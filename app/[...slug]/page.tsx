import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPage, getStaticPages, SectionPage } from '@/components/community-site';

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return getStaticPages();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(`/${slug.join('/')}/`);
  return page
    ? { title: `${page.title} | NgolaConnecter`, description: page.description }
    : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = getPage(`/${slug.join('/')}/`);
  if (!page) notFound();
  return <SectionPage page={page} />;
}
