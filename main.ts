f=require('fs')
i='/input/'+f.readdirSync('/input')
f.writeFileSync('/output/'+i.slice(7,-3)+'.out',(f.readFileSync(i)+'').replace(/^\d+\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
