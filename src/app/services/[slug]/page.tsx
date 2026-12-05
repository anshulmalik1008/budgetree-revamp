import { notFound } from "next/navigation";
import { getService } from "@/data/services";
import ServiceView from "@/components/ServiceView";

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  if (!s) notFound();
  return <ServiceView slug={s.slug} />;
}
