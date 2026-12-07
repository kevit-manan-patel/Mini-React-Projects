function Student ({name,age}) {
    return (
        <>
            {/* <h1 className="text-4xl font-bold text-center text-blue-500 mb-8">This is a Student Component</h1> */}
            <h3 className="text-2xl font-light ">{name}</h3>
            <p>{age}</p>
        </>
    )
}
export default Student;