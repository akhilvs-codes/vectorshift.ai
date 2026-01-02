import { useEffect, useState } from 'react';
import { Handle, Position } from 'reactflow';

export const BaseNode = ({
    title,
    description,
    fields = [],
    handles = [],
    data,
    id,
    innerComponent = null,
}) => {

    useEffect(()=>{

    },[])
    console.log(id);

    // let nameFromId = id.split('-').join('_');
    // console.log(nameFromId);
    
    // const [currName, setCurrName] = useState(nameFromId);
    // const handleNameChange = (e) => {
    //     setCurrName(e.target.value);
    // };


    

    return (
        <div className="base-node">
            <div className="base-node-header">

                <span className="base-node-title">{title}</span>
                <span className='base-node-description'>{description}</span>
            </div>

            <div className="base-node-body">
                {fields.map((field) => (




                    <label key={field.key} className="base-node-field">
                        {field.label}
                        <br />


                        {field.type === 'name' && (
                            (
                                <input
                                    className="base-node-input"
                                    type="text"
                                    value={data[field.key] ?? id}
                                    onChange={(e) =>
                                        data.onChange(id, field.key, e.target.value)
                                    }
                                />
                            )
                        )}
                        {field.type === 'select' && (
                            <select
                                className="base-node-input"
                                value={data[field.key] ?? field.options[0]}
                                onChange={(e) =>
                                    data.onChange(id, field.key, e.target.value)
                                }
                            >
                                {field.options.map((opt) => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                        )}

                        {field.type === 'textarea' && (
                            <textarea
                                // ref={(el) => (textareaRefs.current[field.key] = el)}
                                className="base-node-textarea"
                                value={data[field.key] ?? ''}
                                onChange={(e) =>
                                    data.onChange(id, field.key, e.target.value)
                                }


                            />
                        )}

                        {field.type === 'text' && (
                            (
                                <input
                                    className="base-node-input"
                                    type="text"
                                    value={data[field.key]}
                                    onChange={(e) =>
                                        data.onChange(id, field.key, e.target.value)
                                    }
                                />
                            )
                        )}
                    </label>
                ))}

                {innerComponent && (
                    <div className="base-node-inner">
                        {typeof innerComponent === 'function'
                            ? innerComponent({ data, id })
                            : innerComponent}
                    </div>
                )}
            </div>

            {handles.map((h) => (
                <Handle
                    key={h.id}
                    id={h.id}
                    type={h.type}
                    position={Position[h.position]}
                    className="base-node-handle"
                    style={h?.style}
                />
            ))}
        </div>
    );
};
