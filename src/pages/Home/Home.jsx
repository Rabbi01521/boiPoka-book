import { useLoaderData } from "react-router";
import Banner from "../../components/Banner/Banner";
import Books from "../Books/Books";

const Home = () => {

    const booksData = useLoaderData();
    // console.log(booksData)
    return (
        <div>
            <Banner/>
            <Books booksData={booksData}/>
        </div>
    );
};

export default Home;