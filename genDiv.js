const block = document.querySelector('#block');
const cssCode = document.querySelector('#cssCode');

function update() {
    const h = document.querySelector('#h').value + 'px';
    const w = document.querySelector('#w').value + 'px';
    const bg = document.querySelector('#bg').value;
    const bw = document.querySelector('#bw').value + 'px';
    const bc = document.querySelector('#bc').value;
    const br = document.querySelector('#br').value + '%';
    const bs = document.querySelector('#bs').value;
    const sx = document.querySelector('#sx').value + 'px';
    const sy = document.querySelector('#sy').value + 'px';
    const sb = document.querySelector('#sb').value + 'px';
    const sc = document.querySelector('#sc').value;
    
    document.querySelector('#hVal').textContent = h;
    document.querySelector('#wVal').textContent = w;
    document.querySelector('#bgVal').textContent = bg;
    document.querySelector('#bwVal').textContent = bw;
    document.querySelector('#bcVal').textContent = bc;
    document.querySelector('#brVal').textContent = br;
    document.querySelector('#sxVal').textContent = sx;
    document.querySelector('#syVal').textContent = sy;
    document.querySelector('#sbVal').textContent = sb;
    document.querySelector('#scVal').textContent = sc;
    
    block.style.height = h;
    block.style.width = w;
    block.style.backgroundColor = bg;
    block.style.borderWidth = bw;
    block.style.borderColor = bc;
    block.style.borderRadius = br;
    block.style.borderStyle = bs;
    block.style.boxShadow = `${sx} ${sy} ${sb} ${sc}`;
    
    cssCode.textContent = `.block {\n    height: ${h};\n    width: ${w};\n    background: ${bg};\n    border: ${bw} ${bs} ${bc};\n    border-radius: ${br};\n    box-shadow: ${sx} ${sy} ${sb} ${sc};\n}`;
}

document.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('input', update);
});

update();