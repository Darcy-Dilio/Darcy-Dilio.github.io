# Security Assignment 4 — SQL Injection and Cryptography

| **Student** | Darcy Dilio |
| --- | --- |
| **Student number** | |
| **Module** | Security |
| **Date** | |

## Part 1 — SQL Injection

### Question 1 — Understanding SQL Injection

#### a) What is SQL injection?

SQL injection (SQLi) is an attack where an attacker puts SQL code into an input field, and the web application runs that code as part of its database query.

The cause is that the application builds its query by joining text. It takes the user input and the SQL statement and makes one string:

```sql
SELECT * FROM users WHERE username = '" + input + "'
```

The database cannot see which part of the string came from the user. It reads the full string as one SQL statement. If the input contains SQL symbols (a single quote, `OR`, `--`, `UNION`), the database follows those symbols as commands, not as data. The attacker then changes the logic of the query.

The result can be:

- reading records that the user must not see,
- changing or deleting data,
- bypassing the login page,
- in some setups, running commands on the database server.

#### b) How an attacker bypasses a login page without the correct password

A vulnerable login page usually builds the query like this:

```sql
SELECT * FROM users WHERE username = '<username>' AND password = '<password>'
```

A normal login sends `username = alice` and `password = s3cret`, so the query finds one row, and the page lets the user in.

The attacker does not know the password. The attacker sends SQL syntax instead of a password:

- Username: `admin' --`
- Password: anything, for example `x`

The application builds this query:

```sql
SELECT * FROM users WHERE username = 'admin' --' AND password = 'x'
```

Two parts of the input do the work:

1. `admin'` closes the text value early. The quote that the application added no longer closes the value.
2. `--` turns the rest of the line into a comment. The database ignores `' AND password = 'x'`.

The query that the database actually runs is:

```sql
SELECT * FROM users WHERE username = 'admin'
```

This query does not check the password at all. It returns the `admin` row if that user exists. The login code usually only asks one question: did the query return a row? It gets a row, so it marks the user as logged in. The password was never tested.

A second common payload is `' OR '1'='1' --`. Here the `WHERE` condition is true for every row, so the database returns the first user in the table, which is often the administrator.

#### c) Two security measures the company should implement

**1. Use parameterised queries (prepared statements).**

The SQL code and the user values must travel to the database as separate items. The database compiles the query first, then fills in the values. A value can then never become SQL syntax, because the database treats it only as data.

```java
// Safe: the value is bound, not joined
PreparedStatement st = conn.prepareStatement(
    "SELECT id FROM users WHERE username = ? AND password_hash = ?");
st.setString(1, username);
st.setString(2, passwordHash);
```

The company must replace every place that builds SQL by string joining, in all code paths, including search filters, sort options and admin pages. If the code uses an ORM or query builder, it must use its parameter binding, not raw string fragments.

**2. Validate and whitelist all input, and put a Web Application Firewall (WAF) in front of the application.**

Input validation checks that each value has the expected type, length and format (for example, a user ID must be a number, a sort field must be one of a fixed list). A whitelist accepts only known-good values and rejects everything else. This removes payloads before they reach the query. A WAF adds a second barrier: it inspects requests and blocks known SQL injection patterns.

Two more measures that support these (recommended, not required by the question):

- Give the web application a database account with the lowest rights it needs. It should not be able to drop tables or read unrelated schemas. This limits the damage of a successful attack.
- Turn on database logging and alerting, and use error pages that do not show SQL errors. Error text helps an attacker build payloads.

### Question 2 — Identify the vulnerability

> [!NOTE]
> The screenshot of the query and of the payload did not come through in the document, so this answer uses the standard form of the exercise. If your page shows different text, keep the same reasoning and change the strings.

The page uses this query:

```sql
SELECT * FROM users WHERE username = '$username' AND password = '$password'
```

The attacker sends this username (with `admin` in front to target the administrator account):

```text
admin' OR '1'='1' --
```

#### a) What does `'1'='1'` mean?

`'1'='1'` is a SQL comparison: the text value `1` compared with the same text value `1`. A value is always equal to itself, so this comparison is always **TRUE**.

On its own it is harmless. It becomes an attack because the attacker joins it to the query with `OR`:

```sql
WHERE username = 'admin' OR '1'='1'
```

`A OR TRUE` is always TRUE, whatever `A` is. So the `WHERE` clause is true for every row in the `users` table. The attacker did not guess a password or a username; the attacker added a condition that no data can fail.

#### b) What is the purpose of `--` in this SQL statement?

`--` starts a **SQL comment**. The database ignores everything from `--` to the end of the line.

In the injected query, the comment removes the part of the statement that the attacker does not control:

```sql
SELECT * FROM users WHERE username = '' OR '1'='1' --' AND password = ''
```

Everything after `--` (`' AND password = ''`) is thrown away. So the password condition is gone. The comment also removes the trailing quote that would otherwise cause a syntax error and make the query fail. In MySQL, `--` must be followed by a space (`-- `); `#` also starts a comment. In SQL Server, `--` needs no space.

#### c) Why could this input allow an attacker to bypass authentication?

The input changes the query instead of filling in a value. Step by step:

1. The payload starts with `admin'`. The quote closes the `username` value early. Everything after it is now SQL code, not text.
2. `OR '1'='1'` adds a condition that is always true. Because of the `OR`, the whole `WHERE` clause is now true for every row.
3. `--` comments out `' AND password = '$password'`. The password check is deleted from the query.
4. The database runs roughly `SELECT * FROM users WHERE username = 'admin'`. It returns the `admin` row even though no correct password was given.
5. The login code sees that a row was returned, sets the session for `admin`, and sends the attacker to the logged-in page.

So the attacker gets a valid session as `admin` without knowing the password. The flaw is not the password field: the flaw is that the application treats input as SQL code.

### Question 3 — NoSQL Injection (CyLab challenge)

**What the flaw is.** The login route takes the `email` and `password` values from the request body and runs `JSON.parse()` on any value that starts with `{` and ends with `}`. A normal string stays a string, but a JSON object becomes a JavaScript object. That object then goes straight into `User.findOne()`. MongoDB reads keys that start with `$` as query operators, not as text. So a user can send a query operator in a field that should only hold a password.

**Steps to solve it:**

1. Open the CyLab challenge and log in with the account you created earlier.
2. In the login form, type this in **both** the Email field and the Password field:

   ```json
   {"$ne":null}
   ```

3. Click **Login**. `$ne` means "not equal". The query becomes "find a user whose email is not null and whose password is not null", which matches the first user in the collection. The login succeeds without valid credentials.
4. Press **F12** and open the **Network** tab. Keep it open and log in again if the first request is not listed.
5. Find the login request (usually a `POST` to `/login` or `/api/login`). Open **Response**.
6. Copy the full `token` value from the JSON response.
7. Decode the whole token with a Base64 decoder (CyberChef "From Base64", or `base64 -d` in a terminal). The decoded text holds the flag.

**Why it works.** The application trusts the shape of the input. It should reject anything that is not a string, and it should never pass user objects to the database. The fix is to force the fields to strings, for example `String(req.body.email)`, and to validate their type before the query runs.

[SCREENSHOT:1]
**NoSQL injection challenge.** The screenshot must show the CyLab page with your account, the payload `{"$ne":null}` in both login fields, the Network tab with the login request open on the Response tab (the `token` visible), and the decoded flag.

## Part 2 — Cryptography

### Question 1 — Symmetric vs. asymmetric encryption

| **Characteristic** | **Symmetric encryption** | **Asymmetric encryption** |
| --- | --- | --- |
| Number of keys used | **One** key. The same secret key encrypts and decrypts the data. | **Two** keys that belong together: a **public** key and a **private** key. The public key encrypts (or verifies), and only the private key decrypts (or signs). |
| Key distribution | **Hard.** Both sides must already have the same secret key, and it must travel over a safe channel. The number of keys grows fast: with *n* users you need *n(n − 1)/2* keys. The key is also a single point of failure: if one person leaks it, all messages with that key are open. | **Easy.** The public key is given to everyone openly; it can be published on a website. The private key never leaves its owner, so nothing secret is sent. The cost is that it is much slower, so it is usually used to exchange a symmetric session key (hybrid encryption, as in TLS). |
| Example algorithm | **AES** (AES-128/192/256), also ChaCha20, 3DES, Blowfish. | **RSA**, also ECC/ECDSA, ElGamal, and Diffie–Hellman for key exchange. |

### Question 2 — The other 3 cryptography challenges

**Method for each challenge:**

1. Open the challenge page and read the prompt, the hint and the file or text you are given.
2. Identify what kind of data it is:
   - Text that ends with `=` or `==` and uses only letters, digits, `+` and `/` is probably **Base64**. Decode it; it may be Base64 several times over.
   - Text that is only hex characters (`0-9a-f`) is probably **hex** or a **hash**. Hex can be converted back to bytes; a hash cannot be reversed, so it must be looked up or cracked (try a wordlist in a tool such as `hashcat`, or an online hash database).
   - Letters shifted by a fixed amount is a **Caesar/ROT** cipher. Try ROT13 first, then all 25 shifts. A frequency check shows the shift quickly.
   - A repeating pattern with a key is **Vigenère** or **XOR**. For XOR, try single-byte keys and look for readable English.
   - A number with `e` and `n` given is **RSA**. Check whether `n` is small enough to factor, and whether `e` is small (e = 3 with no padding can be cube-rooted).
3. Use CyberChef for the steps: put the input in **Input**, then add the operations in order. "Magic" suggests a decode chain when you do not know the format.
4. Keep the flag in the form the challenge asks for (often `FLAG{...}` or similar) and check the exact characters and case.

**A safe rule:** for each step, write down the operation you used. That record goes with your answer.

[SCREENSHOT:2]
**Cryptography challenge 1.** Show the challenge name and your CyLab account, the input you were given, your tool or terminal with the conversion step, and the flag accepted by the challenge.

[SCREENSHOT:3]
**Cryptography challenge 2.** Show the challenge name and your CyLab account, the input you were given, your tool or terminal with the conversion step, and the flag accepted by the challenge.

[SCREENSHOT:4]
**Cryptography challenge 3.** Show the challenge name and your CyLab account, the input you were given, your tool or terminal with the conversion step, and the flag accepted by the challenge.

## Submission checklist

- [x] Part 1 Q1 (a, b, c) — written answers above
- [x] Part 1 Q2 (a, b, c) — written answers above
- [ ] Part 1 Q3 — screenshot from your CyLab account (screenshot 1)
- [x] Part 2 Q1 — table completed above
- [ ] Part 2 Q2 — 3 screenshots from your CyLab account (screenshots 2, 3, 4)
- [ ] Student number and date filled in
- [ ] The image in Q2 of the assignment checked against the query and payload used in the answer
