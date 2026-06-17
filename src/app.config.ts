export default defineAppConfig({
  pages: [
    'pages/works/index',
    'pages/booking/index',
    'pages/custom/index',
    'pages/course/index',
    'pages/mine/index',
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#D4A056',
    navigationBarTitleText: '糖画坊',
    navigationBarTextStyle: 'white',
    backgroundColor: '#FFF8E7',
  },
  tabBar: {
    color: '#8D6E63',
    selectedColor: '#D4A056',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/works/index',
        text: '作品',
      },
      {
        pagePath: 'pages/booking/index',
        text: '预约',
      },
      {
        pagePath: 'pages/custom/index',
        text: '定制',
      },
      {
        pagePath: 'pages/course/index',
        text: '教学',
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的',
      },
    ],
  },
})
