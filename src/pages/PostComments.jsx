import { useParams, Link } from "react-router-dom";
import { useFetch } from "../data/useFetch";

function PostComments() {
	const { id } = useParams();
	const { data: post, loading: loadingPost } = useFetch(
		`https://jsonplaceholder.typicode.com/posts/${id}`
	);
	const { data: comments, loading: loadingComments } = useFetch(
		`https://jsonplaceholder.typicode.com/posts/${id}/comments`
	);

	if (loadingPost || loadingComments) return <p>Ładowanie komentarzy...</p>;

	return (
		<div className='p-4'>
			<h3>{post.title}</h3>
			<p>{post.body}</p>
			<h5>Komentarze:</h5>
			<ul>
				{comments.map((c) => (
					<li key={c.id}>
						<b>{c.name}</b> ({c.email}) — {c.body}
					</li>
				))}
			</ul>
			<Link to='/lab05'>← Powrót</Link>
		</div>
	);
}

export default PostComments;
