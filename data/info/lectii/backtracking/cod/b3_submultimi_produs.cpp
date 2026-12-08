#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("back.in");
int n, m[6], x[6];

void submultimi(int k)                  // x[k] = 1 daca elementul k este in submultime
{
    for (int v = 0; v <= 1; v++)
    {
        x[k] = v;
        if (k == n)
        {
            cout << "{";
            bool primul = true;
            for (int i = 1; i <= n; i++)
                if (x[i] == 1)
                {
                    if (!primul) cout << " ";
                    cout << i;
                    primul = false;
                }
            cout << "}\n";
        }
        else submultimi(k + 1);
    }
}

void produs(int k)                      // x[k] din {1..m[k]}
{
    for (int v = 1; v <= m[k]; v++)
    {
        x[k] = v;
        if (k == n)
        {
            for (int i = 1; i <= n; i++) cout << x[i] << " ";
            cout << "\n";
        }
        else produs(k + 1);
    }
}

int main()
{
    fin >> n;                           // 1 <= n <= 4
    for (int i = 1; i <= n; i++) fin >> m[i];   // 1 <= m[i] <= 3
    cout << "submultimi:\n";
    submultimi(1);
    cout << "produs:\n";
    produs(1);
    return 0;
}
