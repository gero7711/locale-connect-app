function SearchBar(props){
return(

<div>
    <input type="text" placeholder={props.placeholder}/>
    <button>Search</button>
</div>
)
}

export default SearchBar;