import Link from 'next/link';
import { notFound } from 'next/navigation';
import { POSTS } from '../../lib/blog.mjs';

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = POSTS.find(entry => entry.slug === slug);
  if (!post) notFound();
  return { title: `${post.title} | DAYUEZI`, description: post.summary };
}

export default async function NotePage({ params }) {
  const { slug } = await params;
  const post = POSTS.find(entry => entry.slug === slug);
  if (!post) notFound();

  return (
    <main className="note-page light">
      <article className="note-content">
        <Link className="note-back" href="/#notes">← 全部文章</Link>
        <header>
          <p className="note-topic">{post.topic}</p>
          <h1>{post.title}</h1>
          <p className="note-summary">{post.summary}</p>
        </header>
        {post.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </article>
    </main>
  );
}
