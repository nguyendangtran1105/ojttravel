import { getDestinations } from '@/services/destinationService';

export async function GET() {
  const destinations = await getDestinations();
  return Response.json(destinations);
}
