import React, { useState } from 'react';

const Todo = () => {
    const [list, setList] = useState([]);
    const [input, setInput] = useState('');
    const [filter, setFilter] = useState('all'); // all, completed, active

    const AddItem = () => {
        const temp = {
            id: Date.now(),
            title: input,
            completed: false,
        };
        setList([...list, temp]);
        setInput('');
    };

    const deleteItem = (ind) => {
        setList(list.filter((item) => item.id !== ind));
    };

    const updateItem = (id, newText) => {
        setList(list.map(todo =>
            todo.id === id ? { ...todo, title: newText } : todo
        ));
    };

    const toggleItem = (id) => {
        setList(list.map((item) =>
            item.id === id ? { ...item, completed: !item.completed } : item
        ));
    };

    const getFilteredList = () => {
        switch (filter) {
            case 'active':
                return list.filter((item) => !item.completed);
            case 'completed':
                return list.filter((item) => item.completed);
            default:
                return list;
        }
    }

    return (
        <>
            <h1>Todo List</h1>
            <div>
                <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder='Enter your todo item' />
                <button onClick={() => AddItem()} >Add</button>
            </div>
            {/* Filter Buttons */}
            <div className="filters">
                <button onClick={() => setFilter('all')}>All</button>
                <button onClick={() => setFilter('active')}>Active</button>
                <button onClick={() => setFilter('completed')}>Completed</button>
            </div>
            <div>
                <ul>
                    {
                        getFilteredList().map((item) => (
                            <>
                                <li key={item.id}>
                                    <input
                                        type="checkbox"
                                        checked={item.completed}
                                        onChange={() => toggleItem(item.id)}
                                    />
                                    <input
                                        type="text"
                                        value={item.title}
                                        onChange={(e) => updateItem(item.id, e.target.value)}
                                    />
                                    <button onClick={() => deleteItem(item.id)}>Delete</button>
                                </li>
                            </>)
                        )
                    }
                </ul>
            </div>


        </>
    )


};

export default Todo;