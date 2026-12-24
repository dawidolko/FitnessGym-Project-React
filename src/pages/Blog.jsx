/* All articles: the first one large, the others as a list with pictures. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { POSTS } from "../data/articles";
import { athletes } from "../data/athletes";
import { Chips } from "../ui/Fields";
import PageHead from "../ui/PageHead";

const TOPICS = [...new Set(POSTS.map((post) => post.topic))];

export default function Blog() {
  const [topic, setTopic] = useState("");
  const list = POSTS.filter((post) => !topic || post.topic === topic);
  return (
    <>
      <PageHead title="Training blog" lead="Six short texts about planning, starting and getting stronger. Each ends with something you can do today." athlete={athletes.bench} court="corner" />
      <div className="wrap posts">
        <Chips label="Topic" value={topic} onChange={setTopic} options={[{ id: "", name: "All" }, ...TOPICS.map((name) => ({ id: name, name }))]} />
        <ul className={`posts__list${topic ? "" : " is-all"}`}>
          {list.map((post) => (
            <li key={post.id}>
              <Link to={`/blog/${post.id}/`}>
                <img src={post.img} width={post.width} height={post.height} alt={post.alt} loading="lazy" />
                <div>
                  <h2>{post.title}</h2>
                  <p>{post.lead}</p>
                  <small>
                    {post.topic}, {post.minutes} min to read
                  </small>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
