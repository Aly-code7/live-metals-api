export default {
  async fetch(): Promise<Response> {
    return Response.json({
      status: "ok",
      message: "Live Metals API is running",
      updatedAt: new Date().toISOString(),
    });
  },
} satisfies ExportedHandler<Env>;