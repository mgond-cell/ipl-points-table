# 🏏 IPL 2022 Points Table (React.js)

Ye ek simple React application hai jo IPL Season 2022 ka points table API se fetch karti hai aur use **Net Run Rate (NRR)** ke hisaab se **Ascending Order** mein display karti hai.

## 🚀 Features
- **Real-time API Fetch:** Data ko external API se fetch kiya gaya hai.
- **Sorting Logic:** Teams ko unke NRR ke basis par sort kiya gaya hai (Lowest to Highest).
- **Responsive Table:** Clean aur readable table structure.
- **React Hooks:** `useState` aur `useEffect` ka sahi istemal.

## 🛠️ Tech Stack
- **Frontend:** React.js
- **Styling:** CSS3
- **API:** [JSON Placeholder/My-JSON-Server](https://my-json-server.typicode.com/FreSauce/json-ipl/data)

## 📋 Installation & Setup

Pehle is repository ko clone karo ya download karo:

1. **Repository clone karein:**
   ```bash
   git clone [https://github.com/mgond-cell/ipl-points-table.git](https://github.com/TUMHARA_USERNAME/ipl-points-table.git)

   Project folder mein jayein:

Bash
cd ipl-dashboard
Dependencies install karein:

Bash
npm install
Project ko run karein:

Bash
npm start
Ab browser mein http://localhost:3000 kholo.

💡 Key Logic Used
Is project mein main kaam NRR sorting ka hai, jo is tarah kiya gaya hai:

JavaScript
const sortedData = data.sort((a, b) => a.NRR - b.NRR);

Made with ❤️ by Mithilesh Gond