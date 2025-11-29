import Link from 'next/link';
import { articles } from '../data';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ibrahima Fall - Blog - Randonnée',
  description: 'Bienvenue sur la page du blog de randonnée',
};
export default function BlogPage() {
  return (
    <>
      {articles.map((article) => {
        const link = `blog/${article.id}`;

        return (
            <div key={article.id} style={{padding : "1rem"}}>
              <h2>{article.title} le {article.date} par {article.author}</h2>
              <Link style={{color:"blue"}} href={link}>Lire l&apos;article</Link>
            </div>
        )
      })}
    </>
  );
}