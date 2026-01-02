import { redirect } from "next/navigation";
import comments from "../../../data/comments";

export async function GET(_request, { params }) {
  const { id } = params;
  if (parseInt(id) > comments.length) {
    redirect("/api/comments");
  }
  const comment = comments.find((comment) => comment.id === parseInt(id));
  return Response.json(comment);
}

export async function PATCH(request, { params }) {
  const { id } = params;
  const comment = comments.find((comment) => comment.id === parseInt(id));
  if (!comment) {
    return new Response("Comment not found", { status: 404 });
  }
  const { text } = await request.json();
  comment.text = text;
  return Response.json(comment);
}

export async function DELETE(request, { params }) {
  const { id } = params;
  const commentIndex = comments.findIndex(
    (comment) => comment.id === parseInt(id)
  );
  if (commentIndex === -1) {
    return new Response("Comment not found", { status: 404 });
  }
  const commentToDelete = comments[commentIndex];
  comments.splice(commentIndex, 1);
  return new Response(JSON.stringify(commentToDelete), {
    headers: { "Content-Type": "application/json" },
    status: 200,
  });
}
