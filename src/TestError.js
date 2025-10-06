import React from "react";
import ErrorBoundary from "./ErrrorBoundary";
import BuggyCounter from "./BuggyCounter";

function TestError(){
    return(
        <div>
            <ErrorBoundary>
                <BuggyCounter/>
            </ErrorBoundary>
        </div>
    );
}

export default TestError;