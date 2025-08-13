"use client";
import { useState, useEffect } from "react";

export default function Blog() {
  const [comments, setComments] = useState([]);
  const [form, setForm] = useState({ name: "", comment: "" });
  const [randomPosts, setRandomPosts] = useState([]);

  useEffect(() => {
    const fetchRandomPosts = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();
        const shuffled = data.sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 5);
        setRandomPosts(selected);
      } catch (err) {
        console.error("Error fetching posts:", err);
      }
    };

    fetchRandomPosts();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.comment) {
      setComments([...comments, { ...form, id: Date.now() }]);
      setForm({ name: "", comment: "" });
    }
  };

  return (
    <div className="bg-[#f7f7f7] min-h-screen py-10 font-sans">
      <div className="bg-white p-5 max-w-[800px] mx-auto rounded-lg shadow-md">
        {/* Random Posts in grid with background */}
        {randomPosts.length > 0 && (
          <div className="mb-6 border-b border-gray-200 pb-4">
            <h2 className="text-xl font-semibold text-[#4b3832] mb-4">
              Random Posts
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {randomPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-[#f1e6d8] rounded-lg shadow p-4"
                >
                  <h3 className="text-lg font-bold text-gray-800">{post.title}</h3>
                  <p className="text-sm text-gray-600">{post.body}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Cafe image and article */}
        <img
          src="/cafe.jpg"
          alt="Cafe Giyon"
          className="w-full h-auto rounded-lg mt-3"
        />

        <h1 className="text-center text-[#4b3832] text-3xl font-bold my-4">
          A Cozy Day at Cafe Giyon
        </h1>
        <p className="mt-3 text-sm text-gray-500">
          By Kaleab Wasihun | July 4, 2025
        </p>

        <div className="mt-5 text-base text-gray-800 space-y-4">
          <p>
            Welcome to Cafe Giyon, your new favorite coffee spot in the heart of
            the city. Our café offers a warm atmosphere, delicious Ethiopian
            coffee, and freshly baked pastries.
          </p>
          <p>
            Whether you want to relax with a book, meet friends, or work on your
            next big project, Café Giyon is the place to be. Come visit us today
            and enjoy your perfect cup of coffee!
          </p>
        </div>

        {/* Comment Form */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-[#4b3832]">Leave a Comment</h2>
          <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter your name"
              required
              className="w-full p-2 border border-gray-300 rounded text-black"
            />
            <textarea
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
              placeholder="Write your comment here..."
              required
              className="w-full p-2 border border-gray-300 rounded h-32 text-black"
            />
            <button
              type="submit"
              className="mt-2 px-5 py-2 bg-[#4b3832] text-white rounded hover:bg-[#3a2e2a]"
            >
              Post Comment
            </button>
          </form>
        </div>

        {/* Comments Section */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-[#4b3832]">Comments</h2>
          <div className="mt-4 space-y-4">
            {comments.map((c) => (
              <div key={c.id} className="border-b border-gray-200 pb-3">
                <p className="font-bold text-[#4b3832]">{c.name}</p>
                <p className="mt-1 text-sm text-gray-700">{c.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
