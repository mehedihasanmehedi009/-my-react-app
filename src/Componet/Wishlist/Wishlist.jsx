 import { useContext } from "react";
import { useNavigate } from "react-router";
import { BookContext } from "../../BookContext";import { Tabs, TabList, Tab, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
// import "./Wishlist.css";

export const Wishlist = () => {
  const { addedToWishlist,addedToRead } = useContext(BookContext);
  const navigate = useNavigate();

  return (
  

     <div className="container mx-auto">
     
     
       <Tabs>
  <TabList>
    <Tab> Red List {addedToRead.length} </Tab>
    <Tab> Wishlist {addedToWishlist.length}</Tab>
  </TabList>

  <TabPanel>
     <div className="max-w-6xl mx-auto px-3 sm:px-5 py-6">
      

      {addedToRead.length === 0 ? (
        <p className="text-gray-500">Your Read list is empty.</p>
      ) : (
        <div className="space-y-3">
          {addedToRead.map((book) => (
            <div
              key={book.bookId}
              className="flex gap-3 sm:gap-4 items-start border border-gray-200 rounded-xl p-3 sm:p-4 bg-white"
            >
              {/* Small Image */}
              <div className="shrink-0 bg-gray-100 rounded-lg w-24 h-28 md:w-32 md:h-36 flex items-center justify-center p-2">
                <img
                  src={book.image}
                  alt={book.bookName}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Book Information */}
              <div className="flex-1 min-w-0">
                <h2 className="font-bold text-base sm:text-lg text-gray-900">
                  {book.bookName}
                </h2>

                <p className="text-sm text-gray-600 mt-1">
                  By: {book.author}
                </p>

                {/* Tags + Year */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2 text-xs">
                  <span className="font-semibold text-gray-800">Tag</span>

                  {book.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-green-50 text-green-600 px-2 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}

                  <span className="text-gray-500">
                    📅 Year: {book.yearOfPublishing}
                  </span>
                </div>

                {/* Publisher + Pages */}
                <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
                  <span>👥 Publisher: {book.publisher}</span>
                  <span>📄 Page: {book.totalPages}</span>
                </div>

                {/* Category + Rating + Button */}
                <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-200">
                  <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs">
                    Category: {book.category}
                  </span>

                  <span className="bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-xs">
                    ⭐ Rating: {book.rating}
                  </span>

                  <button
                    onClick={() => navigate(`/bookDetails/${book.bookId}`)}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded-full text-xs font-semibold transition cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </TabPanel>

  <TabPanel>
       <div className="max-w-6xl mx-auto px-3 sm:px-5 py-6"> 
        

    {addedToWishlist.length === 0 ? (
      <p className="text-gray-500">Your wishlist is empty.</p>
    ) : (
      <div className="space-y-3">
        {addedToWishlist.map((book) => (
          <div
            key={book.bookId}
            className="flex gap-3 sm:gap-4 items-start border border-gray-200 rounded-xl p-3 sm:p-4 bg-white"
          >
            {/* Small Image */}
            <div className="shrink-0 bg-gray-100 rounded-lg w-24 h-28 md:w-32 md:h-36 flex items-center justify-center p-2">
              <img
                src={book.image}
                alt={book.bookName}
                className="max-h-full max-w-full object-contain"
              />
            </div>

              {/* Book Information */}
              <div className="flex-1 min-w-0">
                <h2 className="font-bold text-base sm:text-lg text-gray-900">
                  {book.bookName}
                </h2>

            <p className="text-sm text-gray-600 mt-1">
              By: {book.author}
            </p>

                {/* Tags + Year */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2 text-xs">
                  <span className="font-semibold text-gray-800">Tag</span>

            {book.tags?.map((tag, index) => (
              <span
                key={index}
                className="bg-green-50 text-green-600 px-2 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}

                  <span className="text-gray-500">
                    📅 Year: {book.yearOfPublishing}
                  </span>
                </div>

             {/* Publisher + Pages */}
             <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
               <span>👥 Publisher: {book.publisher}</span>
               <span>📄 Page: {book.totalPages}</span>
             </div>

                {/* Category + Rating + Button */}
                <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-200">
                  <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs">
                    Category: {book.category}
                  </span>

            <span className="bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-xs">
              ⭐ Rating: {book.rating}
            </span>

                 <button
                   onClick={() => navigate(`/bookDetails/${book.bookId}`)}
                   className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded-full text-xs font-semibold transition cursor-pointer"
                 >
                   View Details
                 </button>
               </div>
             </div>
           </div>
         ))}
       </div>
     )}
   </div> 
  </TabPanel>
</Tabs>
     </div>
  );
};