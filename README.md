# Student Registration Form

A plain HTML, CSS and JavaScript registration form. No build step, no npm
install — open `index.html` in a browser and it works.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The form: name, email, mobile, course, gender, password, confirm password |
| `styles.css` | Colours and spacing for the single-column card |
| `script.js` | Validation rules and the success message |

## Run it locally

Double-click `index.html`, or start a tiny web server in this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Validation rules

- **Full name** — required, 2–100 characters, letters, spaces, `.` `'` `-`
- **Email** — required, must look like `name@example.com`
- **Mobile number** — required, 10 digits starting with 6–9
- **Course** — one of Computer Science, Information Technology, Electronics,
  Mechanical, Business Administration
- **Gender** — Male, Female or Other
- **Password** — at least 8 characters, with a letter and a number
- **Confirm password** — must match the password

A message appears under the field that is wrong. When everything is correct, a
confirmation shows the student's name.

## Host on Amazon S3

The folder is static, so it can go straight to S3:

```bash
aws s3 sync . s3://YOUR-BUCKET-NAME --exclude ".git/*"
aws s3 website s3://YOUR-BUCKET-NAME --index-document index.html
```

Then allow public read on the bucket policy and open the bucket's website
endpoint.

## Push to GitHub

```bash
git init
git add .
git commit -m "Student registration form"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/student-registration-form.git
git push -u origin main
```

## Next step: EC2 backend

Submitted details are not saved anywhere yet — the form only validates and
shows a confirmation. To store them later, point the submit handler at an API
running on your EC2 instance and insert the values there.
