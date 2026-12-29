import { motion } from "framer-motion";
import bookGita from "@/assets/book-bhagavad-gita.jpg";
import bookDevotion from "@/assets/book-devotion.jpg";
import bookMindfulness from "@/assets/book-mindfulness.jpg";
import bookUpanishads from "@/assets/book-upanishads.jpg";

const books = [
  { image: bookGita, title: "Bhagavad Gita", description: "Timeless Wisdom of the Ages" },
  { image: bookDevotion, title: "The Path of Devotion", description: "Journey to Divine Love" },
  { image: bookMindfulness, title: "Mindfulness & Meditation", description: "Practical Guide to Inner Calm" },
  { image: bookUpanishads, title: "Essence of Upanishads", description: "Teachings of the Upanishads" },
];

const TeachingsBooks = () => (
  <div>
    <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Recommended Books</h3>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {books.map((b, i) => (
        <motion.div
          key={b.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: i * 0.07 }}
          className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow duration-300 group"
        >
          <div className="h-52 overflow-hidden">
            <img src={b.image} alt={b.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="p-4">
            <h4 className="font-heading text-base font-bold text-foreground mb-0.5">{b.title}</h4>
            <p className="font-body text-xs text-muted-foreground mb-3">{b.description}</p>
            <button className="bg-accent text-accent-foreground font-body text-xs font-semibold px-4 py-1.5 rounded-lg hover:bg-accent/85 active:scale-[0.97] transition-all duration-150">
              Read More
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default TeachingsBooks;
