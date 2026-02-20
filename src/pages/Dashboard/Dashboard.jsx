import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faMessage } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../../auth/AuthContext";
import { useTranslation } from "react-i18next";

export default function Dashboard() {
  const { user } = useAuth();
  const role = user?.role;
  const { t } = useTranslation();

  const storageKey = `profileImage_${role}`;
  const defaultImage =
    role === "Admin" ? "/testimonial-2.jpg" : "/testimonial-4.jpg";

  const [profileImage, setProfileImage] = useState(defaultImage);
  const [isPersonalEdit, setIsPersonalEdit] = useState(false);
  const [isAddressEdit, setIsAddressEdit] = useState(false);

  const [personalData, setPersonalData] = useState(() => {
    const saved = localStorage.getItem("personalData");
    return saved
      ? JSON.parse(saved)
      : {
          firstName: user?.firstName || "",
          lastName: user?.lastName || "",
          dob: "12-10-1990",
          email: "info@binary.com",
          phone: "(+62) 821 2554",
          role: role,
        };
  });

  const [addressData, setAddressData] = useState(() => {
    const saved = localStorage.getItem("addressData");
    return saved
      ? JSON.parse(saved)
      : {
          country: "United Kingdom",
          city: "Leeds",
          postal: "ERT 1254",
        };
  });

  const [personalDraft, setPersonalDraft] = useState(personalData);
  const [addressDraft, setAddressDraft] = useState(addressData);

  useEffect(() => {
    const savedImage = localStorage.getItem(storageKey);
    if (savedImage) setProfileImage(savedImage);
    else setProfileImage(defaultImage);
  }, [storageKey, defaultImage]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileImage(reader.result);
      localStorage.setItem(storageKey, reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handlePersonalSave = () => {
    setPersonalData(personalDraft);
    localStorage.setItem("personalData", JSON.stringify(personalDraft));
    setIsPersonalEdit(false);
  };

  const handleAddressSave = () => {
    setAddressData(addressDraft);
    localStorage.setItem("addressData", JSON.stringify(addressDraft));
    setIsAddressEdit(false);
  };

  return (
    <div className="flex-1 min-h-screen bg-gray-100 dark:bg-[#020617]">

      {/* TOP BAR — المسافة اتحلت هنا */}
      <div className="bg-cyan-400 mx-4 mb-4 rounded-2xl px-4 py-3 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-full md:w-[420px]">
          <input
            type="text"
            placeholder={t("dashboard.search")}
            className="bg-transparent outline-none flex-1 text-sm text-gray-800"
          />
        </div>

        <p className="text-white text-sm font-medium text-center md:text-left">
          {t("dashboard.date")}
        </p>

        <div className="flex items-center gap-4 justify-center md:justify-start">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
            <FontAwesomeIcon icon={faBell} className="text-gray-600 text-lg" />
          </div>
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
            <FontAwesomeIcon icon={faMessage} className="text-gray-600 text-lg" />
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4 md:p-8 space-y-6 text-slate-900 dark:text-slate-100">

        {/* Profile */}
        <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl shadow p-6 flex items-center gap-6">
          <div className="relative shrink-0">
            <img
              src={profileImage}
              alt={t("dashboard.profile")}
              className="w-24 h-24 rounded-full object-cover"
            />
            <label className="absolute bottom-0 right-0 bg-cyan-500 text-white text-xs px-2 py-1 rounded cursor-pointer hover:bg-cyan-400">
              {t("dashboard.change")}
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
          </div>

          <div>
            <h2 className="text-xl font-bold">
              {personalData.firstName} {personalData.lastName}
            </h2>
            <p className="text-gray-500 dark:text-slate-400">{personalData.role}</p>
            <p className="text-gray-400 dark:text-slate-500 text-sm">
              {addressData.city}, {addressData.country}
            </p>
          </div>
        </div>

        {/* Personal Info */}
        <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-lg">{t("dashboard.personalInfo")}</h3>
            <button
              onClick={() =>
                isPersonalEdit
                  ? handlePersonalSave()
                  : (setPersonalDraft(personalData), setIsPersonalEdit(true))
              }
              className="bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-1 rounded"
            >
              {isPersonalEdit ? t("dashboard.save") : t("dashboard.edit")}
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">
            {Object.entries(personalDraft).map(([key, value]) => (
              <div key={key}>
                <span className="text-gray-400 dark:text-slate-400 capitalize">
                  {t(`dashboard.fields.${key}`, key)}
                </span>
                <br />
                {isPersonalEdit ? (
                  <input
                    value={value}
                    onChange={(e) =>
                      setPersonalDraft({ ...personalDraft, [key]: e.target.value })
                    }
                    className="mt-1 border rounded px-2 py-1 w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-gray-300 dark:border-slate-700"
                  />
                ) : (
                  <span className="text-slate-900 dark:text-slate-200">
                    {personalData[key]}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Address */}
        <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-lg">{t("dashboard.address")}</h3>
            <button
              onClick={() =>
                isAddressEdit
                  ? handleAddressSave()
                  : (setAddressDraft(addressData), setIsAddressEdit(true))
              }
              className="border px-5 py-1 rounded border-gray-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800"
            >
              {isAddressEdit ? t("dashboard.save") : t("dashboard.edit")}
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">
            {Object.entries(addressDraft).map(([key, value]) => (
              <div key={key}>
                <span className="text-gray-400 dark:text-slate-400 capitalize">
                  {t(`dashboard.fields.${key}`, key)}
                </span>
                <br />
                {isAddressEdit ? (
                  <input
                    value={value}
                    onChange={(e) =>
                      setAddressDraft({ ...addressDraft, [key]: e.target.value })
                    }
                    className="mt-1 border rounded px-2 py-1 w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-gray-300 dark:border-slate-700"
                  />
                ) : (
                  <span className="text-slate-900 dark:text-slate-200">
                    {addressData[key]}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
