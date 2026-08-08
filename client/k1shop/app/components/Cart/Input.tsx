import React from "react";


type Props =
React.InputHTMLAttributes<HTMLInputElement>
& {
 label:string;
 error?:string;
};



const Input = React.forwardRef<HTMLInputElement,Props>(
(
{
label,
error,
...props
},
ref
)=>{


return (
<div>

<label className="mb-2 block text-sm text-gray-500">
{label}
</label>


<input
ref={ref}
{...props}
className="
w-full
border-b
border-gray-300
py-2
outline-none
focus:border-black
"
/>


{
error &&
<p className="mt-1 text-sm text-red-500">
{error}
</p>
}


</div>
)

});


Input.displayName="Input";


export default Input;