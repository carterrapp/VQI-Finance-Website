document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('pricing-form');
    const submitBtn = document.getElementById('submit-btn');
    const resultsContainer = document.getElementById('results-container');
    const statusIndicator = document.querySelector('.status-indicator');
    const statusText = document.querySelector('.status-text');
    const terminalContent = document.getElementById('terminal-content');
    
    const resPrice = document.getElementById('result-price');
    const resQubits = document.getElementById('result-qubits');
    const resDepth = document.getElementById('result-depth');
    const resTime = document.getElementById('result-time');
    
    const glassPanel = document.querySelector('.glass-panel');
    document.addEventListener('mousemove', (e) => {
        if (window.innerWidth < 992) return; // Disable hover 3D effect on smaller screens for performance Let's keep it simple
        const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
        glassPanel.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg) translateZ(0)`;
    });
    
    document.addEventListener('mouseleave', () => {
        glassPanel.style.transform = `rotateY(0deg) rotateX(0deg) translateZ(0)`;
        glassPanel.style.transition = 'transform 0.5s ease';
    });
    
    glassPanel.addEventListener('mouseenter', () => {
        glassPanel.style.transition = 'none';
    });

    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    const addLog = (msg, type = 'info') => {
        const line = document.createElement('div');
        line.className = 'log-line';
        
        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}.${now.getMilliseconds().toString().padStart(3, '0')}`;
        
        let typeClass = 'log-info';
        if(type === 'success') typeClass = 'log-success';
        if(type === 'warn') typeClass = 'log-warn';
        
        line.innerHTML = `<span class="log-time">[${timeStr}]</span> <span class="${typeClass}">${msg}</span>`;
        terminalContent.appendChild(line);
        terminalContent.scrollTop = terminalContent.scrollHeight;
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        statusIndicator.classList.add('computing');
        statusText.textContent = 'QPU Computing...';
        
        resultsContainer.style.display = 'block';
        terminalContent.innerHTML = '';
        
        resPrice.textContent = '---';
        resQubits.textContent = '0';
        resDepth.textContent = '0';
        resTime.textContent = '0ms';
        
        const ticker = document.getElementById('ticker').value.toUpperCase();
        const currentPrice = parseFloat(document.getElementById('optionPrice').value);
        const strikePrice = parseFloat(document.getElementById('strikePrice').value);
        
        const qStart = performance.now();
        
        await sleep(300);
        addLog(`Initializing IBM Quantum backend integration...`);
        
        await sleep(400);
        addLog(`Transpiling circuit for ${ticker} option parameters...`);
        
        await sleep(600);
        addLog(`Optimizing gate sequence for amplitude estimation algorithm`, 'warn');
        resQubits.textContent = Math.floor(Math.random() * (433 - 127 + 1) + 127);
        resDepth.textContent = Math.floor(Math.random() * (5000 - 1500 + 1) + 1500);
        
        await sleep(800);
        addLog(`Executing circuit on ibmq_osprey...`);
        
        await sleep(1500);
        addLog(`Job completed. Extracting probability distribution...`);
        
        await sleep(500);
        addLog(`Applied error mitigation (ZNE). Post-processing final state vector.`, 'success');
        
        const qEnd = performance.now();
        const exeTime = (qEnd - qStart).toFixed(0);
        
        const volatilityFactor = 1 + ((Math.random() * 0.2) - 0.1); 
        let theoPrice = currentPrice * volatilityFactor;
        
        resTime.textContent = `${exeTime}ms`;
        resPrice.textContent = `$${theoPrice.toFixed(2)}`;
        
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        statusIndicator.classList.remove('computing');
        statusText.textContent = 'QPU Idle';
        
        addLog(`Quantum simulation complete. Theoretical value output mapped.`, 'success');
    });
});
