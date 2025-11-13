export const template =(code, name, 
    subject)=>
        `<!DOCTYPE html>
    <html>
      <head>
        <title>${subject}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            padding: 20px;
          }
        </style>
      </head>
      <body>
        <h1>Hello ${name}</h1>
        <pre>${code}</pre>
      </body>
    </html>
    `;