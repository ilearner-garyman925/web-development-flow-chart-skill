// Example only. Replace all sample pages. Version numbers start at 1.
const flow = {
  title: '場地預約', root: 'home',
  pages: {
    home: {title:'首頁', current:2, versions:[
      {code:'A · 直接預約', image:'', next:[['立即預約','booking']]},
      {code:'C · 先選場地', image:'', next:[['瀏覽場地','list'],['我的預約','history']], planned:['候補通知']}
    ]},
    list: {title:'場地一覽', current:1, versions:[
      {code:'B', image:'', next:[['選取場地','booking']], links:[['返回','home']]}
    ]},
    booking: {title:'預約時段', current:1, versions:[
      {code:'D', image:'', links:[['返回首頁','home']]}
    ]},
    history: {title:'預約紀錄', current:1, versions:[
      {code:'E', image:'', links:[['再預約','booking']]}
    ]}
  }
}
