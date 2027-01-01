import type { AgentCity } from './types';
import { citiesBySlug } from '../../data/cities';
import { usd } from '../../i18n/city-copy';

const median = usd(citiesBySlug['san-gabriel'].medianValue);

export const sanGabriel: AgentCity = {
  slug: 'san-gabriel',
  name: 'San Gabriel',
  checked: '2027-01-01',
  sources: [
    { name: 'City of San Gabriel, FAQs (city limits, permits, records)', url: 'https://sangabrielcity.com/m/faq' },
    { name: 'City of San Gabriel, Tree Preservation', url: 'https://www.sangabrielcity.com/1639/Tree-Preservation' },
    { name: 'San Gabriel Municipal Code § 153.047, ADUs', url: 'https://codelibrary.amlegal.com/codes/sangabriel/latest/sangabriel_ca/0-0-0-26154' },
    { name: '§ 153.621, demolition', url: 'https://codelibrary.amlegal.com/codes/sangabriel/latest/sangabriel_ca/0-0-0-31378' },
    { name: '§ 153.627, preservation incentives', url: 'https://codelibrary.amlegal.com/codes/sangabriel/latest/sangabriel_ca/0-0-0-31480' },
    { name: 'Los Angeles Conservancy', url: 'https://www.laconservancy.org/san-gabriel-historic-preservation-and-cultural-resource-ordinance-update/' },
    { name: 'U.S. Census, ACS 2020–2024', url: 'https://www.census.gov/quickfacts/' },
  ],
  en: {
    title: 'Realtor in San Gabriel, CA | Buy or Sell with Bao Nguyen',
    description: 'Bao Nguyen is a Vietnamese-speaking realtor in San Gabriel, CA. Check city limits, protected trees, ADU covenants and the 45-year rule before you sign.',
    h1: 'Realtor in San Gabriel, CA',
    lead: 'Realtor in San Gabriel, CA, Bao Nguyen is a Vietnamese-speaking real estate agent you can hire to buy a house here or to sell the one you own. City rules on trees, backyard units and older buildings can change what a San Gabriel property is worth to you, so look them up early.',
    points: [
      'Hire him as your buyer’s agent for the search, the offer and the repair talks.',
      'Hire him as your seller’s agent for the price, the listing and the showings.',
      'Use whichever language is easier, and switch when you like.',
    ],
    blocks: [
      {
        kind: 'section',
        h2: 'First question: is the house inside city limits?',
        p: [
          'A San Gabriel mailing address can belong to the city or to unincorporated Los Angeles County. The rules below are the city’s, so they apply only inside its boundary.',
          'The city’s website has a Service Locator that answers this by address, or you can call (626) 308-2806. Do it before you plan an addition.',
        ],
      },
      {
        kind: 'rows',
        h2: 'Four San Gabriel rules buyers run into',
        rows: [
          { name: 'Protected trees', where: 'Single-family zones', detail: 'Oak, sycamore, magnolia and jacaranda are on the Class 1 list. In a front yard, protection starts once the trunk measures more than 19 inches around, which is only about 6 inches across. Removing one takes a permit and an arborist’s report.' },
          { name: 'Backyard units', where: 'Lots with an ADU', detail: 'When the city permits an ADU, a covenant is recorded with the county and binds later owners. It bars rentals shorter than 30 days and selling the unit apart from the house, with a narrow exception in state law.' },
          { name: 'Teardowns', where: 'Buildings 45 years or older', detail: 'A demolition request usually means a historic check by the city first. If it turns out to be a historic resource, demolition can be delayed for up to 180 days.' },
          { name: 'New roofs', where: 'Every house', detail: 'Re-roofing needs a city permit in all cases. Ask the owner for the permit when a listing advertises a new roof.' },
        ],
      },
      { kind: 'cta', text: 'Send Bao a San Gabriel listing and ask what to check.' },
      {
        kind: 'section',
        h2: 'Getting a San Gabriel house ready to list',
        steps: [
          'Compare square footage. The city treats its own building permits as the official record. If the Assessor shows a different size, an addition may never have been permitted.',
          'Request your file. San Gabriel answers public records requests within 10 calendar days, so send yours before photos are booked. Don’t count on blueprints: the city has no original plans for most homes.',
          'Leave the big trees alone. Cutting more than a third of the leaves off a protected tree also needs a permit, and a rushed trim for curb appeal can break that rule.',
          `Set the price from nearby closed sales. The citywide median home value is ${median} in the 2020–2024 Census survey, which says little about one particular block.`,
        ],
        link: { href: '/real-estate/sell/', label: 'What a listing with Bao includes' },
      },
      {
        kind: 'section',
        h2: 'Mission District history and what it means for an owner',
        p: [
          'The Mission was founded in 1771, more than a century before San Gabriel became a city. In 1965 San Gabriel passed a preservation ordinance, the second city in Los Angeles County to do so, after Los Angeles itself. It has since surveyed four areas, from the Mission District to the commercial buildings along Valley Boulevard.',
          'Owners of designated cultural resources can ask for a property tax reduction. The trade is a commitment to specific restoration work and ongoing upkeep. Call the Planning Division to learn whether an address is listed.',
        ],
      },
      {
        kind: 'section',
        h2: 'If you would rather discuss it in Vietnamese',
        p: ['City letters, covenants and permit records arrive in English. Bao can talk through the sale documents with you in Vietnamese, including the disclosures and the home inspector’s findings. For a covenant’s legal effect, ask a real estate attorney.'],
        link: { href: '/real-estate/buy/', label: 'Steps for San Gabriel Valley buyers' },
      },
    ],
    faqH2: 'Before you call: San Gabriel questions',
    faq: [
      ['Can I rent out a San Gabriel ADU by the night?', 'No. City code requires ADU rentals to run longer than 30 days. Price an income property on longer leases.'],
      ['The garage is now a bedroom. Is that a problem?', 'It can be. Find out whether the city issued a permit and how the house meets its parking rule, then decide whether to ask the owner to fix it or adjust your offer.'],
      ['Is Bao a licensed broker?', 'Yes, he is a broker associate with California DRE license #02014645. He is also a loan officer, but choosing him as your realtor does not tie you to his financing.'],
      ['Will the city mark my property lines?', 'No. San Gabriel recommends a licensed surveyor, which is worth arranging if a fence or driveway looks misplaced.'],
    ],
    ctaEnd: 'A San Gabriel house to find or sell',
  },
  vi: {
    title: 'Realtor người Việt ở San Gabriel, CA | Bao Nguyen',
    description: 'Cần realtor người Việt ở San Gabriel, CA? Bao Nguyen nói về ranh giới thành phố, cây được bảo vệ, ADU và luật nhà trên 45 năm trước khi bạn mua hay bán.',
    h1: 'Realtor người Việt ở San Gabriel, CA',
    lead: 'Realtor người Việt ở San Gabriel, CA, Bao Nguyen là chuyên viên địa ốc bạn có thể thuê để tìm mua nhà tại đây hoặc bán căn đang ở. Luật thành phố về cây lớn, ADU sau vườn và nhà cũ ảnh hưởng đến việc bạn được làm gì với miếng đất, vì vậy nên tra sớm.',
    points: [
      'Môi giới cho bên mua: tìm nhà, viết offer, thương lượng chuyện sửa chữa.',
      'Môi giới cho bên bán: đưa ra giá, đăng nhà và đón khách đến xem.',
      'Nói tiếng Việt hay tiếng Anh tùy bạn, đổi qua lại lúc nào cũng được.',
    ],
    blocks: [
      {
        kind: 'section',
        h2: 'Căn nhà có thật sự thuộc thành phố San Gabriel?',
        p: [
          'Địa chỉ thư ghi San Gabriel có thể thuộc thành phố, cũng có thể thuộc phần đất do Quận Los Angeles quản lý. Các luật dưới đây là của thành phố, nên chỉ áp dụng bên trong ranh giới.',
          'Trang web thành phố có công cụ Service Locator để tra theo địa chỉ, hoặc bạn gọi (626) 308-2806. Nên tra trước khi tính chuyện xây thêm.',
        ],
      },
      {
        kind: 'rows',
        h2: 'Bốn luật của San Gabriel người mua hay gặp',
        rows: [
          { name: 'Cây được bảo vệ', where: 'Khu nhà riêng lẻ', detail: 'Cây sồi, sycamore, mộc lan và phượng tím đều thuộc danh sách Class 1. Ở sân trước, cây được bảo vệ khi chu vi thân trên 19 inch, tức đường kính chỉ khoảng 6 inch. Muốn đốn phải xin phép và có báo cáo của chuyên gia về cây.' },
          { name: 'Nhà phụ ADU', where: 'Lô đất có ADU', detail: 'Khi thành phố cấp phép ADU, một bản giao ước được ghi vào hồ sơ của quận và ràng buộc cả chủ sau. Theo đó, không được cho thuê ngắn hạn dưới 30 ngày và không được bán riêng ADU, trừ một ngoại lệ hẹp trong luật tiểu bang.' },
          { name: 'Đập bỏ xây lại', where: 'Công trình từ 45 năm tuổi', detail: 'Khi bạn xin đập nhà, thành phố thường xem xét giá trị lịch sử trước. Nếu đó là tài sản lịch sử, việc đập bỏ có thể bị hoãn tối đa 180 ngày.' },
          { name: 'Thay mái', where: 'Mọi căn nhà', detail: 'Lợp lại mái luôn cần giấy phép. Thấy quảng cáo “mái mới” thì hãy hỏi chủ nhà xem giấy phép đó.' },
        ],
      },
      { kind: 'cta', text: 'Gửi Bao một căn đang rao ở San Gabriel và hỏi cần xem gì.' },
      {
        kind: 'section',
        h2: 'Bốn việc nên làm trước khi rao bán',
        steps: [
          'So diện tích. Thành phố coi giấy phép xây cất mình đã cấp là hồ sơ chính thức. Nếu số của Assessor khác đi, có thể từng có phần cơi nới không phép.',
          'Xin hồ sơ nhà. San Gabriel trả lời yêu cầu hồ sơ công trong 10 ngày theo lịch, nên gửi đơn trước ngày hẹn chụp hình. Đừng trông vào bản vẽ gốc, vì thành phố không giữ bản vẽ của phần lớn nhà.',
          'Khoan tỉa cây to. Cắt hơn một phần ba tán lá của cây được bảo vệ cũng cần xin phép, kể cả khi bạn chỉ muốn sân trước gọn hơn.',
          `Lấy giá từ những căn gần đó đã bán xong. Khảo sát Census 2020–2024 ghi trung vị toàn thành phố là ${median}, nhưng con số này không nói được nhiều về riêng một con đường.`,
        ],
        link: { href: '/vi/real-estate/sell/', label: 'Khi Bao đăng bán nhà, bạn được gì' },
      },
      {
        kind: 'section',
        h2: 'Khu Mission và quyền lợi của chủ nhà lịch sử',
        p: [
          'Mission có từ năm 1771, hơn một thế kỷ trước khi San Gabriel trở thành thành phố. Năm 1965, nơi đây ban hành luật bảo tồn, là thành phố thứ hai trong Quận Los Angeles làm việc này, chỉ sau Los Angeles. Từ đó đã có bốn khu được khảo sát, từ Mission District đến các tòa nhà thương mại dọc Valley Boulevard.',
          'Chủ của tài sản văn hóa đã được thành phố chỉ định có thể xin giảm thuế bất động sản. Đổi lại, họ cam kết phục hồi những hạng mục cụ thể và giữ gìn lâu dài. Hãy gọi Planning Division để biết một địa chỉ có trong danh sách hay không.',
        ],
      },
      {
        kind: 'section',
        h2: 'Giấy tờ tiếng Anh, trao đổi tiếng Việt',
        p: ['Thư của thành phố, bản giao ước và hồ sơ giấy phép đều viết bằng tiếng Anh. Bao cùng bạn xem lại giấy tờ mua bán, những điều người bán khai và kết quả kiểm tra nhà bằng tiếng Việt. Về hiệu lực pháp lý của giao ước, hãy hỏi luật sư địa ốc.'],
        link: { href: '/vi/real-estate/buy/', label: 'Các bước dành cho người mua' },
      },
    ],
    faqH2: 'Người mua và người bán ở San Gabriel hay thắc mắc',
    faq: [
      ['ADU ở San Gabriel cho thuê theo đêm được không?', 'Không. Luật thành phố buộc hợp đồng thuê ADU phải dài hơn 30 ngày. Nếu mua để có thu nhập, hãy tính theo tiền thuê dài hạn.'],
      ['Garage đã thành phòng ngủ thì có sao không?', 'Có thể có. Hãy tìm hiểu xem thành phố đã cấp phép chưa và căn nhà đáp ứng quy định chỗ đậu xe ra sao, rồi mới quyết định yêu cầu chủ sửa lại hay giảm giá offer.'],
      ['Bao có bằng broker không?', 'Có. Anh là broker associate, số DRE California #02014645. Anh cũng làm khoản vay, nhưng chọn anh làm realtor không buộc bạn phải vay qua anh.'],
      ['Thành phố có đo ranh đất giùm không?', 'Không. San Gabriel khuyên thuê nhà trắc địa có giấy phép, nhất là khi hàng rào hay lối xe trông lệch.'],
    ],
    ctaEnd: 'Tìm nhà hay bán nhà tại San Gabriel',
  },
};
