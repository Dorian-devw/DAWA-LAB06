import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "../src/models/User.js";
import Post from "../src/models/Post.js";

dotenv.config();

const animalPosts = [
  {
    title: "Golden en el parque",
    content: "Un golden retriever jugando con su pelota en una tarde soleada.",
    hashtags: ["animales", "domesticos", "perros", "golden"],
    imageUrl: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Gato curioso",
    content: "Un gato doméstico observando todo desde la ventana de casa.",
    hashtags: ["animales", "domesticos", "gatos", "michi"],
    imageUrl: "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Amanecer con elefantes",
    content: "Familia de elefantes en la sabana al amanecer, paisaje impresionante.",
    hashtags: ["animales", "silvestres", "elefantes", "safari"],
    imageUrl: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Lobo en la nieve",
    content: "Un lobo gris caminando entre nieve fresca y bosque invernal.",
    hashtags: ["animales", "silvestres", "lobo", "naturaleza"],
    imageUrl: "https://images.unsplash.com/photo-1588167056547-c183313da47d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Tucan tropical",
    content: "Ave colorida posando sobre una rama en plena selva.",
    hashtags: ["animales", "silvestres", "aves", "tucan"],
    imageUrl: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Conejo de casa",
    content: "Conejo doméstico descansando tranquilo sobre una manta suave.",
    hashtags: ["animales", "domesticos", "conejo", "hogar"],
    imageUrl: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Zorro entre hojas",
    content: "Un zorro silvestre en bosque otoñal buscando alimento.",
    hashtags: ["animales", "silvestres", "zorro", "bosque"],
    imageUrl: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Guacamayo brillante",
    content: "Guacamayo de colores intensos capturado en primer plano.",
    hashtags: ["animales", "silvestres", "guacamayo", "aves"],
    imageUrl: "https://images.unsplash.com/photo-1520808663317-647b476a81b9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Husky en descanso",
    content: "Perro husky acostado con mirada tranquila y expresiva.",
    hashtags: ["animales", "domesticos", "husky", "perros"],
    imageUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Ciervo del bosque",
    content: "Ciervo atento en su entorno natural rodeado de árboles.",
    hashtags: ["animales", "silvestres", "ciervo", "naturaleza"],
    imageUrl: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Tortuga marina",
    content: "Tortuga nadando en agua cristalina, escena muy tranquila.",
    hashtags: ["animales", "silvestres", "tortuga", "oceano"],
    imageUrl: "https://images.unsplash.com/photo-1496196614460-48988a57fccf?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Panda relajado",
    content: "Panda descansando entre ramas de bambú en su hábitat.",
    hashtags: ["animales", "silvestres", "panda", "bambu"],
    imageUrl: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Caballo al galope",
    content: "Caballo corriendo libre en campo abierto al atardecer.",
    hashtags: ["animales", "domesticos", "caballo", "campo"],
    imageUrl: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Loro en rama",
    content: "Loro de plumaje intenso observando su entorno desde una rama.",
    hashtags: ["animales", "silvestres", "loro", "aves"],
    imageUrl: "https://images.unsplash.com/photo-1547721064-da6cfb341d50?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Hamster curioso",
    content: "Pequeño hamster explorando su casita con mucha energía.",
    hashtags: ["animales", "domesticos", "hamster", "mascotas"],
    imageUrl: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Koala descansando",
    content: "Koala abrazando un árbol de eucalipto bajo sombra.",
    hashtags: ["animales", "silvestres", "koala", "australia"],
    imageUrl: "https://images.unsplash.com/photo-1525253086316-d0c936c814f8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Tigre sigiloso",
    content: "Tigre caminando con mirada fija entre vegetación húmeda.",
    hashtags: ["animales", "silvestres", "tigre", "felinos"],
    imageUrl: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Vaca en pradera",
    content: "Vaca pastando en una pradera verde durante la mañana.",
    hashtags: ["animales", "domesticos", "vaca", "granja"],
    imageUrl: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Búho nocturno",
    content: "Búho sobre rama observando de noche con gran atención.",
    hashtags: ["animales", "silvestres", "buho", "nocturno"],
    imageUrl: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1200&q=80",
  },
];

async function seedAnimals() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("No existe MONGO_URI en el archivo .env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    let users = await User.find();
    if (!users.length) {
      await User.insertMany([
        {
          name: "Frank",
          lastName: "Sinca",
          email: "frank.sinca.animals@example.com",
          age: 24,
          phoneNumber: "999111222",
          password: "animal12345",
        },
        {
          name: "William",
          lastName: "Arevalo",
          email: "william.arevalo.animals@example.com",
          age: 24,
          phoneNumber: "999333444",
          password: "animal12345",
        },
      ]);
      users = await User.find();
    }

    const userIds = users.map((u) => u._id);

    // Limpia posts de prueba previos para evitar duplicados al re-seedear.
    await Post.deleteMany({ hashtags: { $in: ["animales", "silvestres", "domesticos"] } });

    await Post.insertMany(
      animalPosts.map((post, index) => ({
        ...post,
        user: userIds[Math.floor(Math.random() * userIds.length)],
        createdAt: new Date(Date.now() - index * 3600 * 1000),
        updatedAt: new Date(),
      }))
    );

    console.log(`Seeder listo: ${animalPosts.length} posts insertados.`);
  } catch (error) {
    console.error("Error en seedAnimals:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seedAnimals();
