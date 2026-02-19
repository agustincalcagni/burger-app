export async function GET() {
  try {
    const response = await fetch(
      "https://solid-geolocation.vercel.app/location",
    );
    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    return Response.json({ message: "Error en el servidor" + error });
  }
}
