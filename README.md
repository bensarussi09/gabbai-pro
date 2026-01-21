# 🕍 GabbaiPro

![React](https://img.shields.io/badge/React-v19.0-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?style=flat&logo=vite)
![Status](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-yellow)

> **מערכת דיגיטלית חכמה לניהול משימות הגבאי בבית הכנסת.**
> "יגעת ומצאת תאמין!"

GabbaiPro היא אפליקציית React מודרנית שנועדה לעזור לגבאי בית הכנסת לנהל את המטלות השוטפות בצורה יעילה, מסודרת ומכובדת. המערכת מחליפה את הפתקים הישנים בלוח דיגיטלי המאפשר מעקב, סינון ותיעוד משימות.

---

## 📖 אודות הפרויקט (About)

ניהול בית כנסת דורש מעקב אחרי עשרות פרטים קטנים – מהזמנת יין לקידוש ועד תיקון המזגן. GabbaiPro מספקת ממשק נקי (RTL), מהיר ומותאם אישית לצרכים אלו.
האפליקציה שומרת את הנתונים באופן מקומי (Local Storage), כך שהמידע נשמר גם לאחר סגירת הדפדפן, ללא צורך בשרת חיצוני.

### 📸 תצוגה מקדימה (Preview)

![App Screenshot](./screenshot.png)

---

## ✨ פיצ'רים מרכזיים (Key Features)

* ✅ **ניהול משימות מלא (CRUD):** הוספה, עריכה (בקלות ע"י דאבל-קליק), מחיקה וסימון כבוצע.
* ✅ **שמירה אוטומטית:** כל הנתונים נשמרים אוטומטית ב-`localStorage` של הדפדפן.
* ✅ **סינון חכם:** צפייה בכל המשימות / משימות פעילות / משימות שהושלמו.
* ✅ **ממשק מותאם (Theming):** עיצוב ברוח יהודית עם צבעי "כחול מלכותי" ו"זהב", ופונט 'Assistant' קריא.
* ✅ **חוויית משתמש:** אנימציות עדינות, הצגת כמות משימות לביצוע, ואפשרות לניקוי היסטוריה.

---

## 🛠 טכנולוגיות (Tech Stack)

הפרויקט נבנה באמצעות הטכנולוגיות החדשות ביותר בסביבת React:

* **Core:** [React 19](https://react.dev/) - שימוש ב-Hooks מתקדמים.
* **Build Tool:** [Vite](https://vitejs.dev/) - לסביבת פיתוח מהירה וביצועים אופטימליים.
* **Styling:** Pure CSS with CSS Variables (Custom Properties) - לעיצוב רספונסיבי וקל לתחזוקה.
* **State Management:** React `useState` & `useEffect`.
* **Icons & Fonts:** שימוש בפונט Google Fonts (Assistant) ואייקונים קלים (Unicode).

---

## 🚀 הרצת הפרויקט (Getting Started)

כדי להריץ את הפרויקט אצלך במחשב, עקוב אחרי השלבים הבאים:

### דרישות קדם
* Node.js מותקן על המחשב.

### התקנה

1.  שכפל את ה-Repository:
    ```bash
    git clone [https://github.com/YourUsername/gabbai-pro.git](https://github.com/YourUsername/gabbai-pro.git)
    ```
2.  היכנס לתיקייה:
    ```bash
    cd gabbai-pro
    ```
3.  התקן את חבילות התוכנה:
    ```bash
    npm install
    ```
4.  הרץ את שרת הפיתוח:
    ```bash
    npm run dev
    ```

האפליקציה תרוץ בכתובת: `http://localhost:5173`

---

## 📂 מבנה הפרויקט (Structure)

```text
src/
├── components/
│   ├── GabbaiPanel.jsx   # פאנל ניהול, סינון וניקוי
│   ├── MitzvahInput.jsx  # טופס הוספת משימה חדשה
│   ├── MitzvahItem.jsx   # רכיב משימה בודדת (כולל עריכה)
│   └── MitzvahList.jsx   # רשימת המשימות
├── App.jsx               # לוגיקה ראשית וניהול State
├── App.css               # עיצוב ייחודי לאפליקציה
├── index.css             # הגדרות גלובליות ומשתני צבעים
└── main.jsx              # נקודת הכניסה (Entry Point)
