import { PageHero, Section } from "@/components/blocks";
import { site } from "@/data/site";

export const metadata = {
  title: "Chính sách bảo mật",
  description: "Chính sách bảo mật của WorldMap Edu: thu thập, sử dụng, lưu trữ thông tin đăng ký của bạn như thế nào và cách liên hệ để yêu cầu chỉnh sửa, xóa.",
  alternates: { canonical: "/chinh-sach-bao-mat" },
};

export default function Privacy() {
  return (
    <>
      <PageHero title="Chính sách bảo mật" lead="Thông tin bạn gửi được dùng thế nào." />
      <Section>
        <div className="prose">
          <h2>Chúng tôi thu thập gì</h2>
          <p>Những gì bạn điền trong form đăng ký: họ tên, ngày sinh, giới tính, trường, địa chỉ và số điện thoại của học sinh; họ tên, quan hệ và số điện thoại của phụ huynh; khóa học quan tâm; nguồn bạn biết đến trung tâm. Ô không bắt buộc thì bạn có thể để trống.</p>
          <h2>Dùng để làm gì</h2>
          <p>Chỉ để gọi lại tư vấn khóa học và xếp lớp. Chúng tôi không bán thông tin của bạn.</p>
          <h2>Lưu ở đâu</h2>
          <p>Thông tin đăng ký được lưu trong bảng tính Google của trung tâm, chỉ nhân sự phụ trách tư vấn được xem.</p>
          <h2>Quyền của bạn</h2>
          <p>Muốn xem, sửa hoặc xóa thông tin đã gửi, bạn gọi <a href={site.tel}>{site.phone}</a>.</p>
          <p>{site.company}, mã số thuế {site.taxCode}.</p>
        </div>
      </Section>
    </>
  );
}
