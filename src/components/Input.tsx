interface InputProps{
    type? : string;
    placeholder : string;
}

export default function Input({
    type = "text",
    placeholder,
} : InputProps){
    return (
        <input type= {type}
        placeholder= {placeholder}
        className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-orange-500 bg-white"
        />
    );
}