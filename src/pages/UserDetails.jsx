import { useParams, Link } from "react-router-dom";
import { useFetch } from "../data/useFetch";
import { Card, ListGroup, Button } from "react-bootstrap";

function UserDetails() {
	const { id } = useParams();
	const {
		data: user,
		loading,
		error,
	} = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`);

	if (loading) return <p>Ładowanie danych użytkownika...</p>;
	if (error) return <p>Błąd podczas pobierania danych: {error}</p>;
	if (!user || !user.id) return <p>Nie znaleziono użytkownika.</p>;

	return (
		<div className='p-4 d-flex justify-content-center'>
			<Card style={{ width: "28rem" }} className='shadow-lg'>
				<Card.Body>
					<Card.Title>{user.name}</Card.Title>
					<Card.Subtitle className='mb-3 text-muted'>
						@{user.username}
					</Card.Subtitle>

					<ListGroup variant='flush'>
						<ListGroup.Item>
							<b>Email:</b> {user.email}
						</ListGroup.Item>
						<ListGroup.Item>
							<b>Telefon:</b> {user.phone}
						</ListGroup.Item>
						<ListGroup.Item>
							<b>Miasto:</b> {user.address.city}
						</ListGroup.Item>
						<ListGroup.Item>
							<b>Firma:</b> {user.company.name}
						</ListGroup.Item>
						<ListGroup.Item>
							<b>Strona:</b> {user.website}
						</ListGroup.Item>
					</ListGroup>

					<div className='text-center mt-4'>
						<Link to='/lab05'>
							<Button variant='secondary'>← Powrót do tabeli</Button>
						</Link>
					</div>
				</Card.Body>
			</Card>
		</div>
	);
}

export default UserDetails;
