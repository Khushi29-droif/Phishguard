# 🛡️ PhishGuard – Phishing URL Detector

Hi! 

PhishGuard is a mini project I built to explore how phishing websites can be identified through URL analysis.

We often come across unfamiliar links while browsing the internet. Some of these links may lead to fake websites designed to steal personal information. I wanted to build a simple tool that checks a URL for suspicious patterns and gives users an idea of its potential risk.

## What can PhishGuard do?

- Scan a website URL with a single click.
- Calculate a risk score between 0 and 100.
- Classify URLs as Low Risk, Suspicious, or High Risk.
- Identify suspicious words such as login, verify, and password.
- Detect URLs that use IP addresses instead of domain names.
- Check for URLs that do not use HTTPS.
- Identify unusually long URLs and suspicious symbols.
- Display recently scanned URLs using browser storage.

## 💻 Technologies I used

- **HTML** – To build the webpage structure.
- **CSS** – To design the interface.
- **JavaScript** – To handle URL scanning and display results.
- **Node.js** – To run the backend.
- **Express.js** – To handle URL analysis requests.

## 🚀 Getting Started

Want to try PhishGuard on your computer? Follow these steps.

**1. Clone the repository**

```bash
git clone https://github.com/Khushi29-droif/Phishguard.git
```

**2. Open the project folder**

```bash
cd Phishguard
```

**3. Install the required packages**

```bash
npm install
```

**4. Start the server**

```bash
node server.js
```

**5. Open this link in your browser**

```text
http://localhost:3000
```

That's it! You can now enter a URL and try scanning it.

## 🔍 How does it work?

1. Enter the website URL you want to check.
2. Click on the Scan URL button.
3. PhishGuard sends the URL to the backend.
4. The backend checks it for predefined suspicious patterns.
5. A risk score and the detected issues are displayed on the screen.

##  Project Structure

```text
Phishguard/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
└── .gitignore
```

##  What I learned

While building this project, I got hands-on experience with frontend development, connecting a frontend to a backend using Express.js, handling API requests, and using Git and GitHub to manage and share my code.

It also helped me understand some of the basic techniques used to identify suspicious URLs.

## A small note

PhishGuard is a beginner-level educational project that uses rule-based URL checking. It is not a complete phishing detection system, and a Low Risk result does not guarantee that a website is safe.

##  About the Developer

**Khushi29-droif**

GitHub: [@Khushi29-droif](https://github.com/Khushi29-droif)

Thanks for checking out my project! 
