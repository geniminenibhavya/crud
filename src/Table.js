function Table(props){
    return(
    <table className="table table-striped">
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
            </tr>
        </thead>
        <tbody>
            {props.users.map(user => (
                <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                        <button className="btn btn-primary m-1" onClick={() => props.editUser(user)}>Edit</button>
                        <button className="btn btn-danger" onClick={() => props.deleteUser(user.id)}>Delete</button>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
)
}
export default Table;