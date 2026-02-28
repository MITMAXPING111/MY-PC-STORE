import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Wrench } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/common/Button';

export const BuildPCBanner: React.FC = () => {
  const navigate = useNavigate();

  const handleBuildPC = () => {
    navigate('/build-pc');
    window.scrollTo(0, 0);
  };

  return (
    <section className="py-6">
      <Container>
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <h2 className="text-2xl lg:text-3xl font-semibold text-white tracking-tight mb-2">
              Build PC theo cấu hình của bạn
            </h2>
            <p className="text-gray-400 max-w-lg">
              Tự chọn linh kiện, xây dựng cấu hình PC Gaming/Workstation phù hợp với nhu cầu và ngân sách của bạn.
            </p>
          </div>
          <Button onClick={handleBuildPC} className="flex items-center gap-2 whitespace-nowrap">
            <Wrench className="w-5 h-5" />
            Build PC ngay
          </Button>
        </div>
      </Container>
    </section>
  );
};

