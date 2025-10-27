# CurrenSync – Real-Time Currency Converter

**CurrenSync** is a lightweight web application that performs real-time currency conversions using live exchange rates.  
It’s built with **Node.js**, **Express**, and **Vanilla JavaScript**, demonstrating strong skills in full-stack web development, RESTful APIs, and interactive frontend design.

---

##  Features
- Fetches and displays live exchange rates from a public API  
- Converts between any two global currencies instantly  
- Simple, fast, and responsive user interface  
-  Demonstrates RESTful API consumption and backend routing  
-  Modular structure using Express routes  
-  User-friendly design with clear conversion feedback  

---

##  Tech Stack
- **Frontend:** HTML, CSS, JavaScript (Vanilla)  
- **Backend:** Node.js, Express.js  
- **API:** [Open Exchange Rate API (ER-API)](https://open.er-api.com/)  

---

## ⚙️ How It Works
1. The frontend fetches the list of available currencies from `/api/currencies`.  
2. The user selects the “From” and “To” currencies and enters an amount.  
3. The backend fetches live exchange rates from ER-API and performs the conversion.  
4. The result is displayed instantly on the page.

---

## Folder Structure
CurrenSync/
│
├── public/
│ ├── index.html
│ ├── script.js
│ └── style.css
│
├── routes/
│ └── converter.js
│
├── server.js
└── package.json


---

##  Run Locally
```bash
# Clone the repository
git clone https://github.com/ess-142/CurrenSync.git

# Navigate into the project
cd CurrenSync

# Install dependencies
npm install

# Start the server
node server.js
