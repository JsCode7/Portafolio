import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { posts } from '@/constants/posts';
import Label from '@/components/Label';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}
async function getPost({ params }: Props) {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, subtitle: description, cover } = await getPost(props);
  return {
    title: title + ' | José Daniel Sánchez',
    description,
    openGraph: { title, description, images: [cover], type: 'article' },
    twitter: { card: 'summary_large_image', title, description, images: [cover] },
  };
}
export default async function Post(props: Props) {
  const post = await getPost(props);
  return (
    <main id="contenido" className="article inner">
      <Link className="link" href="/#blog">
        <ArrowLeft /> Volver al blog
      </Link>
      <article>
        <Label>{post.category}</Label>
        <h1>{post.title}</h1>
        <Image src={post.cover} alt="" width={1100} height={480} loading="eager" />
        {post.paragraphs.map((text, index) => (
          <p key={index}>{text}</p>
        ))}
      </article>
      <Link className="link" href="/#blog">
        <ArrowLeft /> Más artículos
      </Link>
    </main>
  );
}
