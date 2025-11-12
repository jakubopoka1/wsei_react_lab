import { Routes, Route, Navigate } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import Lab01 from "./pages/Lab01";
import Lab02 from "./pages/Lab02";
import Lab3Page from "./pages/Lab3Page";
import Lab04 from "./pages/Lab04";
import Lab5Page from "./pages/Lab5Page";
import { people } from "./module-data";
import AddForm from "./forms/AddForm";
import EditForm from "./forms/EditForm";
import { AppProvider } from "./data/AppProvider";
import UserDetails from "./pages/UserDetails";
import PostComments from "./pages/PostComments";

function App() {
	return (
		<AppProvider>
			<div style={{ paddingTop: "80px", paddingBottom: "70px" }}></div>
			<Routes>
				<Route path='/' element={<Navigate to='/home' replace />} />
				<Route element={<RootLayout />}>
					<Route path='home' element={<Home />} />
					<Route path='lab01' element={<Lab01 />} />
					<Route path='lab02' element={<Lab02 />} />
					<Route path='lab02/:id' element={<Lab02 />} />
					<Route path='lab03' element={<Lab3Page data={people} />} />
					<Route path='lab04' element={<Lab04 />} />
					<Route path='/lab04/add' element={<AddForm />} />
					<Route path='/lab04/edit/:id' element={<EditForm />} />
					<Route
						path='/lab04/edit'
						element={<p className='text-danger'>Brak ID osoby do edycji.</p>}
					/>
					<Route path='lab05' element={<Lab5Page />} />
					<Route path='lab05' element={<Lab5Page />} />
					<Route path='lab05/users/:id' element={<UserDetails />} />
					<Route path='lab05/posts/:id/comments' element={<PostComments />} />
				</Route>
			</Routes>
		</AppProvider>
	);
}

export default App;
