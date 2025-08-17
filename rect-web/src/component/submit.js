import { Link } from "react-router-dom";

export default function Submit(props) {


    const { mode, name, date, setDate, subject, setSubject, cause, setCause, startDate, setStartDate, endDate, setEndDate } = props;


    const commonInputStyles = {
        backgroundColor: mode === 'dark' ? '#2d3534' : 'white',
        color: mode === 'dark' ? 'white' : 'black',
        caretColor: mode === 'dark' ? 'yellow' : 'blue'
    };


    return (
        <>
            <div className="container ">
                <h1 className='my-3 text-info'>Apllication Generator</h1>
                <div className="row g-3">
                    <div className="col-md-4" style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
                        <label>Name:</label>
                        <input
                            type="text"
                            className="form-control form-control-sm"
                            value={name}
                            onChange={(e) => props.setName(e.target.value)}
                            placeholder="Enter your name"
                            style={commonInputStyles}
                        />
                    </div>

                    <div className="col-md-4" style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
                        <label>Application Date:</label>
                        <input
                            type="date"
                            className="form-control form-control-sm"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            style={commonInputStyles}
                        />
                    </div>

                    <div className="col-md-4" style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
                        <label>Subject:</label>
                        <input
                            type="text"
                            className="form-control form-control-sm"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            placeholder="Enter subject"
                            style={commonInputStyles}
                        />
                    </div>

                    <div className="col-md-4" style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
                        <label>Leave Start Date:</label>
                        <input
                            type="date"
                            className="form-control form-control-sm"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            style={commonInputStyles}
                        />
                    </div>

                    <div className="col-md-4" style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
                        <label>Leave End Date:</label>
                        <input
                            type="date"
                            className="form-control form-control-sm"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            style={commonInputStyles}
                        />
                    </div>

                    <div className="col-md-12" style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
                        <label>Cause (reason for leave):</label>
                        <textarea
                            className="form-control form-control-sm"
                            rows="3"
                            value={cause}
                            onChange={(e) => setCause(e.target.value)}
                            placeholder="Reason for leave"
                            style={commonInputStyles}
                        />
                    </div>
                </div>
            </div>
            <div className="container">
                <Link className={`text-center btn btn-${props.btnMode==='success'? 'danger': 'success'} me-2 mt-5`} to="/submit" >Submit-Text</Link>
            </div>

        </>
    );
}
;