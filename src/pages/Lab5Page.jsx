import { useFetch } from "../data/useFetch";
import { Table, Dropdown } from "react-bootstrap";
import { useEffect, useReducer } from "react";
import { Link } from "react-router-dom";

const tableReducer = (state, action) => {
	switch (action.type) {
		case "SET_DATA":
			return action.payload;
		case "SORT_USER_ASC":
			return [...state].sort((a, b) => a.user.localeCompare(b.user));
		case "SORT_USER_DESC":
			return [...state].sort((a, b) => b.user.localeCompare(a.user));
		case "SORT_TITLE_ASC":
			return [...state].sort((a, b) => a.title.localeCompare(b.title));
		case "SORT_TITLE_DESC":
			return [...state].sort((a, b) => b.title.localeCompare(a.title));
		case "SORT_COMMENTS_ASC":
			return [...state].sort((a, b) => a.commentsCount - b.commentsCount);
		case "SORT_COMMENTS_DESC":
			return [...state].sort((a, b) => b.commentsCount - a.commentsCount);
		case "SORT_DEFAULT":
			return action.payload;
		default:
			return state;
	}
};

function Lab5Page() {
	const { data: posts, loading: loadingPosts } = useFetch(
		"https://jsonplaceholder.typicode.com/posts"
	);
	const { data: users, loading: loadingUsers } = useFetch(
		"https://jsonplaceholder.typicode.com/users"
	);
	const { data: comments, loading: loadingComments } = useFetch(
		"https://jsonplaceholder.typicode.com/comments"
	);

	const [sortedData, dispatch] = useReducer(tableReducer, []);
	const isLoading = loadingPosts || loadingUsers || loadingComments;

	useEffect(() => {
		if (!isLoading) {
			const tableData = posts.map((post) => ({
				id: post.id,
				userId: post.userId,
				user: users.find((u) => u.id === post.userId)?.username || "Unknown",
				title: post.title,
				commentsCount: comments.filter((c) => c.postId === post.id).length,
			}));
			dispatch({ type: "SET_DATA", payload: tableData });
		}
	}, [isLoading, posts, users, comments]);

	if (isLoading) return <p>Ładowanie danych...</p>;

	const originalData = posts.map((post) => ({
		id: post.id,
		userId: post.userId,
		user: users.find((u) => u.id === post.userId)?.username || "Unknown",
		title: post.title,
		commentsCount: comments.filter((c) => c.postId === post.id).length,
	}));

	return (
		<div className='p-4'>
			<h2>Laboratorium 5 – Tabela</h2>

			<Table striped bordered hover responsive>
				<thead>
					<tr>
						<th>
							<Dropdown>
								<Dropdown.Toggle variant='success' id='dropdown-user'>
									User
								</Dropdown.Toggle>
								<Dropdown.Menu>
									<Dropdown.Item
										onClick={() => dispatch({ type: "SORT_USER_ASC" })}>
										Ascending order
									</Dropdown.Item>
									<Dropdown.Item
										onClick={() => dispatch({ type: "SORT_USER_DESC" })}>
										Descending order
									</Dropdown.Item>
									<Dropdown.Item
										onClick={() =>
											dispatch({ type: "SORT_DEFAULT", payload: originalData })
										}>
										Natural order
									</Dropdown.Item>
								</Dropdown.Menu>
							</Dropdown>
						</th>

						<th>
							<Dropdown>
								<Dropdown.Toggle variant='success' id='dropdown-title'>
									Post title
								</Dropdown.Toggle>
								<Dropdown.Menu>
									<Dropdown.Item
										onClick={() => dispatch({ type: "SORT_TITLE_ASC" })}>
										Ascending order
									</Dropdown.Item>
									<Dropdown.Item
										onClick={() => dispatch({ type: "SORT_TITLE_DESC" })}>
										Descending order
									</Dropdown.Item>
									<Dropdown.Item
										onClick={() =>
											dispatch({ type: "SORT_DEFAULT", payload: originalData })
										}>
										Natural order
									</Dropdown.Item>
								</Dropdown.Menu>
							</Dropdown>
						</th>

						<th>
							<Dropdown>
								<Dropdown.Toggle variant='success' id='dropdown-comments'>
									Comments count
								</Dropdown.Toggle>
								<Dropdown.Menu>
									<Dropdown.Item
										onClick={() => dispatch({ type: "SORT_COMMENTS_ASC" })}>
										Ascending order
									</Dropdown.Item>
									<Dropdown.Item
										onClick={() => dispatch({ type: "SORT_COMMENTS_DESC" })}>
										Descending order
									</Dropdown.Item>
									<Dropdown.Item
										onClick={() =>
											dispatch({ type: "SORT_DEFAULT", payload: originalData })
										}>
										Natural order
									</Dropdown.Item>
								</Dropdown.Menu>
							</Dropdown>
						</th>
					</tr>
				</thead>

				<tbody>
					{sortedData.map((row) => (
						<tr key={row.id}>
							<td>
								<Link
									to={`/lab05/users/${row.userId}`}
									style={{ textDecoration: "none" }}>
									{row.user}
								</Link>
							</td>
							<td>
								<Link
									to={`/lab05/posts/${row.id}/comments`}
									style={{ textDecoration: "none" }}>
									{row.title}
								</Link>
							</td>
							<td>{row.commentsCount}</td>
						</tr>
					))}
				</tbody>
			</Table>
		</div>
	);
}

export default Lab5Page;
