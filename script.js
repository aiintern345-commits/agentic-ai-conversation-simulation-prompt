document
.getElementById("generateBtn")
.addEventListener("click", generateSimulation);

function generateSimulation(){

    const scenario =
    document.getElementById("scenario").value.trim();

    const goal =
    document.getElementById("goal").value.trim();

    const tools =
    document.getElementById("tools").value.trim();

    const constraints =
    document.getElementById("constraints").value.trim();

    const tone =
    document.getElementById("tone").value;

    if(
        !scenario ||
        !goal ||
        !tools ||
        !constraints
    ){
        alert("Please fill all fields.");
        return;
    }

    const toolList = tools
    .split(",")
    .map(tool => tool.trim())
    .filter(tool => tool !== "");

    let toolSteps = "";

    toolList.forEach((tool,index)=>{

        toolSteps += `
        <div class="step">
            <h3>STEP ${index + 3}: Use ${tool}</h3>

            <p>
                <span class="highlight">Reasoning:</span>
                The agent identified <strong>${tool}</strong> as necessary to accomplish the goal efficiently.
            </p>

            <p>
                <span class="highlight">Action:</span>
                Simulating use of ${tool} to progress toward completion.
            </p>
        </div>
        `;
    });

    const output = `

    <div class="section">
        <h2>🤖 Agent Persona</h2>

        <p>
            You are a highly capable
            <strong>${scenario}</strong>
            operating with a
            <strong>${tone}</strong>
            communication style.
            You reason step-by-step,
            validate outcomes,
            and utilize available tools responsibly.
        </p>
    </div>

    <div class="section">
        <h2>🎯 Goal</h2>
        <p>${goal}</p>
    </div>

    <div class="section">
        <h2>🛠 Available Tools</h2>
        <p>${tools}</p>
    </div>

    <div class="section">
        <h2>⚡ Constraints</h2>
        <p>${constraints}</p>
    </div>

    <div class="section">
        <h2>📋 Execution Plan</h2>

        <div class="step">
            <h3>STEP 1: Analyze Goal</h3>

            <p>
                <span class="highlight">Reasoning:</span>
                Understand objectives and expected outcomes.
            </p>

            <p>
                <span class="highlight">Action:</span>
                Break the goal into smaller executable tasks.
            </p>
        </div>

        <div class="step">
            <h3>STEP 2: Create Strategy</h3>

            <p>
                <span class="highlight">Reasoning:</span>
                Determine the most efficient execution path.
            </p>

            <p>
                <span class="highlight">Action:</span>
                Build a structured implementation roadmap.
            </p>
        </div>

        ${toolSteps}

        <div class="step">
            <h3>STEP ${toolList.length + 3}: Review Results</h3>

            <p>
                <span class="highlight">Reasoning:</span>
                Ensure quality, consistency, and compliance.
            </p>

            <p>
                <span class="highlight">Action:</span>
                Validate outputs against all requirements.
            </p>
        </div>

    </div>

    <div class="section">
        <h2>✅ Verification Checklist</h2>

        <p>✓ Goal analyzed successfully</p>
        <p>✓ Strategy generated</p>
        <p>✓ Tools utilized effectively</p>
        <p>✓ Constraints respected</p>
        <p>✓ Tone maintained throughout execution</p>
    </div>

    <div class="section">
        <h2>🏆 Final Result</h2>

        <p>
            The Agentic AI successfully completed the simulation,
            developed an execution strategy,
            utilized the specified tools,
            validated outputs,
            and produced a result aligned with the provided goal and constraints.
        </p>
    </div>
    `;

    const result =
    document.getElementById("result");

    result.style.display = "block";
    result.innerHTML = output;

    result.scrollIntoView({
        behavior:"smooth"
    });
}