import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "../src/models/User.js";
import Post from "../src/models/Post.js";

dotenv.config();

const newUsers = [
  {
    name: "Frank",
    lastName: "Sinca",
    email: "fsinca@tecsup.edu.pe",
    age: 21,
    phoneNumber: "999000001",
    password: "tecsup2024",
  },
  {
    name: "Fernando",
    lastName: "Mas",
    email: "fmas@tecsup.edu.pe",
    age: 21,
    phoneNumber: "999000002",
    password: "tecsup2024",
  },
  {
    name: "Aldy",
    lastName: "Montoya",
    email: "amontoya@tecsup.edu.pe",
    age: 21,
    phoneNumber: "999000003",
    password: "tecsup2024",
  },
];

async function resetUsers() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("No existe MONGO_URI en el archivo .env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const postsDeleted = await Post.deleteMany({});
    const usersDeleted = await User.deleteMany({});

    const inserted = await User.insertMany(newUsers);

    console.log("Reset de usuarios completado.");
    console.log(`- Posts eliminados: ${postsDeleted.deletedCount}`);
    console.log(`- Usuarios eliminados: ${usersDeleted.deletedCount}`);
    console.log(`- Usuarios creados: ${inserted.length}`);
    inserted.forEach((u) => {
      console.log(`  · ${u.name} ${u.lastName} <${u.email}>`);
    });
  } catch (error) {
    console.error("Error en resetUsers:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

resetUsers();
