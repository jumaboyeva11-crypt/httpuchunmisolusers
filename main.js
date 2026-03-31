const express = require('express');
const app = express();

// Body parsing avtomatik
app.use(express.json());

// Foydalanuvchilar ro'yxati
let users = [
    { id: 1, name: "Asal", email: "asaljumaboyeva@gmail.com" },
    { id: 2, name: "Tom", email: "tom1@gmail.com" },
    { id: 3, name: "Anna", email: "anna23@gmail.com" }
];

// Barcha foydalanuvchilarni ko'rsatish
app.get('/users', (req, res) => {
    res.json({ users });
});

// Yangi foydalanuvchi qo'shish
app.post('/create-user', (req, res) => {
    const { id, name, email } = req.body;

    if (!id || !name || !email) {
        return res.status(400).json({ message: "Id, name va email kiritilishi shart" });
    }

    const existUser = users.find(user => user.id === id);
    if (existUser) {
        return res.status(400).json({ message: "Bunday foydalanuvchi mavjud" });
    }

    const newUser = { id, name, email };
    users.push(newUser);

    res.status(201).json({
        message: "Foydalanuvchi muvaffaqiyatli qo'shildi",
        data: newUser
    });
});

// Id orqali foydalanuvchini olish
app.get('/user/:id', (req, res) => {
    const id = +req.params.id;
    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ message: "Foydalanuvchi topilmadi" });
    }

    res.json({
        message: "Foydalanuvchi topildi",
        data: user
    });
});

// Serverni ishga tushurish
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server port ${PORT} da ishlamoqda`);
});