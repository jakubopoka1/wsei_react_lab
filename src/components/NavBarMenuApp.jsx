import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";

function NavBarMenuApp() {
	return (
		<Navbar
			variant='dark'
			expand='lg'
			fixed='top'
			className='w-100'
			style={{ backgroundColor: "#28a745" }}>
			<Container fluid>
				<Navbar.Brand href='/'>WSEI Laboratorium</Navbar.Brand>
				<Navbar.Toggle aria-controls='basic-navbar-nav' />
				<Navbar.Collapse id='basic-navbar-nav'>
					<Nav className='me-auto'>
						<Nav.Link href='/home'>Home</Nav.Link>
						<Nav.Link href='/lab01'>Lab 1</Nav.Link>
						<Nav.Link href='/lab02'>Lab 2</Nav.Link>
						<Nav.Link href='/lab03'>Lab 3</Nav.Link>
						<Nav.Link href='/lab04'>Lab 4</Nav.Link>
						<Nav.Link href='/lab05'>Lab 5</Nav.Link>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
}

export default NavBarMenuApp;
