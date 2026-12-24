/* One article with its picture, and two more to read. */
import { Link, useParams } from "react-router-dom";
import { day, POSTS } from "../data/articles";
import PageHead from "../ui/PageHead";
import NotFound from "./NotFound";

export default function Post() {
  const { id } = useParams();
  const index = POSTS.findIndex((post) => String(post.id) === id);
  if (index < 0) return <NotFound />;
  const post = POSTS[index];
  const more = [1, 2].map((by) => POSTS[(index + by) % POSTS.length]);
  return (
    <article>
      <PageHead title={post.title} lead={post.lead} trail={[["/blog/", "Blog"]]} court="arc">
        <p className="page-head__meta">
          By Dawid Olko, updated <time dateTime={post.updated}>{day(post.updated)}</time>. {post.minutes} min to read.
        </p>
      </PageHead>
      <div className="wrap article">
        <figure className={post.height > post.width ? "is-tall" : undefined}>
          <img src={post.img} width={post.width} height={post.height} alt={post.alt} />
        </figure>
        <div className="prose">{post.body}</div>
      </div>
      <aside className="wrap more" aria-labelledby="more-title">
        <h2 id="more-title">Read next</h2>
        <ul className="posts__list">
          {more.map((item) => (
            <li key={item.id}>
              <Link to={`/blog/${item.id}/`}>
                <img src={item.img} width={item.width} height={item.height} alt="" loading="lazy" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.lead}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </article>
  );
}
