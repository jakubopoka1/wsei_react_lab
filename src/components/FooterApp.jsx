import React from "react";
import { Container } from "react-bootstrap";

function FooterApp() {
	return (
		<footer
			className='text-white text-center py-2 fixed-bottom w-100'
			style={{ backgroundColor: "#333" }}>
			<Container
				className='d-flex justify-content-center align-items-center'
				style={{ gap: "10px" }}>
				<img
					src='src/assets/WSEI-Kraków-logo-570x570.png'
					alt='Logo uczelni'
					height='30'
				/>
				<p className='mt-2 mb-0'>
					Autor: Jakub Opoka | jakub.opoka@microsoft.wsei.edu.pl
				</p>
			</Container>
		</footer>
	);
}

export default FooterApp;
