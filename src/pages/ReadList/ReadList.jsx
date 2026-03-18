import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getStoredBook } from "../../utility/addToDB";

const ReadList = () => {

    const [readList, setReadList] = useState([])

    // worst case
    const bookData = useLoaderData();

    console.log(bookData)

    useEffect(() =>{
        const storedBookData = getStoredBook();
        const convertedStoredBooks = storedBookData.map(id => parseInt(id));

        const myReadList = bookData.filter(book => convertedStoredBooks.includes(book.bookId));

        console.log(myReadList)
        setReadList(myReadList)

    }, [bookData])

  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="card bg-base-300 rounded-box grid h-20 place-items-center mt-4 font-bold text-4xl">
        Books
      </div>

      <div className="flex justify-center mt-5 w-[150px] mx-auto">
        <select
          defaultValue="Sort By"
          className="select select-neutral"
        >
          <option disabled={true}>Sort By</option>
          <option>Rating</option>
          <option>Totall Pages</option>
          {/* <option>South East Asia</option> */}
        </select>
      </div>

      {/* name of each tab group should be unique */}
      <div className="tabs tabs-lift  my-16">
        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Read Books"
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          Boook I Read: {readList.length}
        </div>

        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Whishlist Books"
          defaultChecked
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          My WhishList 
        </div>
      </div>
    </div>
  );
};

export default ReadList;
