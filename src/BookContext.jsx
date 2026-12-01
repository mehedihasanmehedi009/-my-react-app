import { createContext, useState } from 'react';
import { toast } from 'react-toastify';
export const BookContext = createContext();

function BookProvider({children}) {
    const [addedToRead, setAddedToRead] = useState([]);
  const [addedToWishlist, setAddedToWishlist] = useState([]);
  
 const handleAddToRead = (currentBook) => {
    const isAlreadyAdded = addedToRead.find(
      (book) => book.bookId === currentBook.bookId
    );
    console.log("Current Book:", currentBook,addedToRead);

  if (isAlreadyAdded) {
    toast.info("This book is already added to your Read list.");
    return;
  }

  setAddedToRead([...addedToRead, currentBook]);
  toast.success(`"${currentBook.bookName}" has been added to your Read list.`);
};

const handleAddToWishlist = (currentBook) => {
  const isAlreadyAdded = addedToWishlist.find(
    (book) => book.bookId === currentBook.bookId
  );

  if (isAlreadyAdded) {
    toast.info("This book is already added to your Wishlist.");
    return;
  }

  setAddedToWishlist([...addedToWishlist, currentBook]);
    toast.success(`"${currentBook.bookName}" has been added to your Wishlist.`);
};
    const data = 
    {
        addedToRead,
        addedToWishlist,
        handleAddToRead,
        handleAddToWishlist
    }
    return (
           <BookContext.Provider value={data}>
            {children}
          </BookContext.Provider>

    );
}

export default BookProvider;