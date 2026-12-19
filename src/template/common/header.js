function headerTem(logo, nav) {
    return `
        <header class="header">
            <div class="logo">
                ${logo}
            </div>
            <nav class="nav">
                ${nav}
            </nav>
            <div class="btn-list">
                <button class="btn"></button>
            </div>
            <search class="search"></search>
        </header>
    `
}
