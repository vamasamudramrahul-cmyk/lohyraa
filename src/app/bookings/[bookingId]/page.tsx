import { BookingWorkspace } from "@/components/booking/workspace";
export default async function BookingDetailPage({ params }: { params: Promise<{ bookingId: string }> }) {
  const { bookingId } = await params;
  return <BookingWorkspace role="hirer" selectedId={bookingId} />;
}
