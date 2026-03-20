import { ZuploContext, ZuploRequest } from "@zuplo/runtime";

export default async function (
  response: Response,
  request: ZuploRequest,
  context: ZuploContext
) {
  const data = await response.json();

  const scope = String(request.user?.data?.scope || "");

  if (scope.includes("read:documents") && Array.isArray(data.value)) {
    data.value = data.value.filter((item: any) => item.id !== 3);
  }

  return new Response(JSON.stringify(data), {
    status: response.status,
    headers: response.headers
  });
}