import type { Metadata } from "next";
import { Gallery } from "../../../components/Gallery";
import { styles } from "../../../data/styles";

export const dynamicParams = false;

export function generateStaticParams() {
  return styles.map((style) => ({ id: style.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const style = styles.find((item) => item.id === id);
  return { title: style ? `${style.name} · Design gallery` : "Design gallery" };
}

export default async function StyleRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Gallery styleId={id} />;
}
