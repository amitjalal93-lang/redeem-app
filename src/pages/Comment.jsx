import React, { useState } from "react";

/**
 * ThreadedComments
 * - Infinite nested replies supported
 * - Reply box can be opened for any comment (by id)
 * - Uses recursion to render nested replies
 *
 * Usage: <ThreadedComments />
 */

export default function ThreadedComments() {
  // sample starter data (optional)
  const [comments, setComments] = useState([
    {
      id: 1,
      user: "Ravi",
      text: "Yeh pehla comment hai.",
      time: new Date().toISOString(),
      replies: [
        {
          id: 11,
          user: "Priya",
          text: "Iska reply — aur iske andar bhi reply ho sakta hai.",
          time: new Date().toISOString(),
          replies: [],
        },
      ],
    },
    {
      id: 2,
      user: "Meena",
      text: "Second comment yahan hai.",
      time: new Date().toISOString(),
      replies: [],
    },
  ]);

  // track which comment's reply box is open (store id or null)
  const [openReplyFor, setOpenReplyFor] = useState(null);

  // hold temporary reply text per-comment id
  const [replyTextMap, setReplyTextMap] = useState({});

  // top-level new comment text
  const [newComment, setNewComment] = useState("");

  // helper — generate avatar url from name
  const avatarFor = (name, size = 48) =>
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      name
    )}&background=0D8ABC&color=fff&size=${size}`;

  // recursive fn to add a reply to a comment with targetId
  const addReplyToTree = (nodes, targetId, replyObj) => {
    return nodes.map((node) => {
      if (node.id === targetId) {
        // push reply to this node
        return {
          ...node,
          replies: [...node.replies, replyObj],
        };
      } else if (node.replies && node.replies.length > 0) {
        return {
          ...node,
          replies: addReplyToTree(node.replies, targetId, replyObj),
        };
      } else {
        return node;
      }
    });
  };

  // called when posting a reply to a comment id
  const handlePostReply = (parentId) => {
    const text = (replyTextMap[parentId] || "").trim();
    if (!text) return;

    const replyObj = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      user: "You",
      text,
      time: new Date().toISOString(),
      replies: [],
    };

    setComments((prev) => addReplyToTree(prev, parentId, replyObj));
    // clear reply box
    setReplyTextMap((m) => ({ ...m, [parentId]: "" }));
    setOpenReplyFor(null);
  };

  // add a top-level comment
  const handlePostComment = () => {
    const text = newComment.trim();
    if (!text) return;
    const newObj = {
      id: Date.now(),
      user: "You",
      text,
      time: new Date().toISOString(),
      replies: [],
    };
    setComments((c) => [newObj, ...c]);
    setNewComment("");
  };

  // small pretty time formatter (e.g., "2m ago" or fallback to locale time)
  const prettyTime = (iso) => {
    try {
      const diff = Date.now() - new Date(iso).getTime();
      const s = Math.floor(diff / 1000);
      if (s < 60) return `${s}s ago`;
      const m = Math.floor(s / 60);
      if (m < 60) return `${m}m ago`;
      const h = Math.floor(m / 60);
      if (h < 24) return `${h}h ago`;
      const d = Math.floor(h / 24);
      return `${d}d ago`;
    } catch {
      return new Date(iso).toLocaleString();
    }
  };

  // recursion: render comments and their nested replies
  const RenderComments = ({ nodes, depth = 0 }) => {
    return (
      <div className={depth === 0 ? "" : "ml-6"}>
        {nodes.map((c) => (
          <div key={c.id} className="mb-4">
            <div className="flex gap-3">
              <img
                src={avatarFor(c.user, 40)}
                alt={c.user}
                className="w-9 h-9 rounded-full shrink-0"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-sm">{c.user}</p>
                  <span className="text-xs text-gray-500">
                    {prettyTime(c.time)}
                  </span>
                </div>
                <p className="text-gray-800 mt-1">{c.text}</p>

                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() =>
                      setOpenReplyFor((prev) => (prev === c.id ? null : c.id))
                    }
                    className="text-xs text-blue-600 hover:underline"
                  >
                    Reply
                  </button>
                  {/* optional - like count placeholder */}
                  <button className="text-xs text-gray-500 hover:text-gray-700">
                    Like
                  </button>
                </div>

                {/* Reply box for THIS comment */}
                {openReplyFor === c.id && (
                  <div className="mt-3">
                    <textarea
                      value={replyTextMap[c.id] || ""}
                      onChange={(e) =>
                        setReplyTextMap((m) => ({
                          ...m,
                          [c.id]: e.target.value,
                        }))
                      }
                      placeholder={`Reply to ${c.user}...`}
                      rows={3}
                      className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring focus:ring-blue-200 resize-none"
                    />
                    <div className="flex gap-2 justify-end mt-2">
                      <button
                        onClick={() => {
                          setReplyTextMap((m) => ({ ...m, [c.id]: "" }));
                          setOpenReplyFor(null);
                        }}
                        className="px-3 py-1 text-sm border rounded-md"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handlePostReply(c.id)}
                        className="px-3 py-1 text-sm bg-green-600 text-white rounded-md hover:bg-green-700"
                      >
                        Post Reply
                      </button>
                    </div>
                  </div>
                )}

                {/* nested replies */}
                {c.replies && c.replies.length > 0 && (
                  <div className="mt-3">
                    <RenderComments nodes={c.replies} depth={depth + 1} />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-2xl mx-auto mt-8 p-5 bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-semibold mb-4">Discussion</h2>

      {/* New top-level comment */}
      <div className="flex gap-3 mb-4">
        <img
          src={avatarFor("You", 48)}
          alt="you"
          className="w-11 h-11 rounded-full"
        />
        <div className="flex-1">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a public comment..."
            rows={3}
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring focus:ring-blue-300 resize-none"
          />
          <div className="flex justify-end mt-2">
            <button
              onClick={handlePostComment}
              className="bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700"
            >
              Comment
            </button>
          </div>
        </div>
      </div>

      {/* Comments list */}
      <div>
        {comments.length === 0 ? (
          <p className="text-gray-500">No comments yet — be the first!</p>
        ) : (
          <RenderComments nodes={comments} />
        )}
      </div>
    </div>
  );
}
