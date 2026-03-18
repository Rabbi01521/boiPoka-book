import { useLoaderData, useParams } from "react-router";
import { addToStoreDB } from "../../utility/addToDB";

const BookDetails = () => {
  const booksData = useLoaderData();

  const { id } = useParams();

  const bookId = parseInt(id);

  // console.log(booksData, id)

  const singleBookData = booksData.find((book) => book.bookId === bookId);

  // console.log(singleBookData)

  const handleMarkAsRead = id => {
    // store with Id
    // where to store
    // array or collection
    // if book already exist the show a alart
    // if book not exist then push in the collection or array

    addToStoreDB(id);

  }

  return (
    <div className="max-w-[1200px] mx-auto my-15">
      <div className="card lg:card-side bg-base-100 shadow-sm grid grid-cols-2">
        <figure className="bg-[#F3F3F3]">
          <img
            className="p-18 w-xl"
            src={singleBookData.image}
            alt={singleBookData.bookName}
          />
        </figure>
        <div className="card-body">
          <div>
            <h2 className="card-title text-5xl">{singleBookData.bookName}</h2>
            <p className="text-2xl mt-5">By: {singleBookData.author}</p>
          </div>
          <div className="divider"></div>
          <div>
            <p className="text-2xl">{singleBookData.category}</p>
          </div>
          <div className="divider"></div>
          <div>
            <p>
              <span className="font-bold">Review: </span>{" "}
              {singleBookData.review}
            </p>
          </div>
          <div>
            <div className="card-actions justify-start my-4">
              <span className="font-bold ">Tag </span>
              {singleBookData.tags.map((tag, index) => (
                <div key={index} className="badge badge-soft badge-success">
                  {tag}
                </div>
              ))}
            </div>
          </div>
          <div className="divider"></div>
          <div>
            <h3 className="mb-3">Number of Pages: {singleBookData.totalPages}</h3>
            <h3 className="mb-3">Publisher: {singleBookData.publisher}</h3>
            <h3 className="mb-3">Year of Publishing: {singleBookData.yearOfPublishing}</h3>
            <h3 className="mb-3">Rating: {singleBookData.rating}</h3>
          </div>
          <div className="card-actions mt-5">
              <button onClick={() => handleMarkAsRead(id)} className="btn btn-neutral btn-outline">Mark As Read</button>
              <button className="btn btn-active btn-info">Add To Whishlist</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
